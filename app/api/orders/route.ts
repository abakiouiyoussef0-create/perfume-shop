import { supabaseAdmin } from '@/lib/supabase/admin';
import { NextResponse } from 'next/server';
import { z } from 'zod';

const OrderSchema = z.object({
  customer_name: z.string().min(2),
  customer_phone: z.string().min(8),
  address: z.string().min(5),
  city: z.string().min(2),
  items: z.array(z.object({
    id: z.string(),
    quantity: z.number().min(1)
  }))
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = OrderSchema.parse(body);

    // 1. Fetch Prices
    const { data: products } = await supabaseAdmin
      .from('products')
      .select('id, price, name')
      .in('id', data.items.map(i => i.id));

    if (!products) throw new Error("Product fetch failed");

    // 2. Calculate
    let total = 0;
    const orderItemsPayload = [];
    const telegramItems = [];

    for (const item of data.items) {
      const product = products.find(p => p.id === item.id);
      if (!product) continue;
      
      total += product.price * item.quantity;
      
      orderItemsPayload.push({
        product_id: product.id,
        quantity: item.quantity,
        price_at_purchase: product.price
      });
      
      telegramItems.push(`- ${product.name} (x${item.quantity})`);
    }

    // 3. Insert Order
    const { data: order, error } = await supabaseAdmin
      .from('orders')
      .insert({
        customer_name: data.customer_name,
        customer_phone: data.customer_phone,
        address: data.address,
        city: data.city,
        total: total,
        status: 'COD_PENDING'
      })
      .select()
      .single();

    if (error) throw error;

    // 4. Insert Items
    await supabaseAdmin.from('order_items').insert(
      orderItemsPayload.map(i => ({ ...i, order_id: order.id }))
    );

    // 5. Telegram Notification
    const message = `
📦 *NEW ORDER DETECTED*
ID: \`${order.id.split('-')[0]}\`
👤 ${data.customer_name}
📞 ${data.customer_phone}
📍 ${data.city}

🛒 *Items:*
${telegramItems.join('\n')}

💰 *Total: $${total}*
    `.trim();

    await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            chat_id: process.env.TELEGRAM_CHAT_ID,
            text: message,
            parse_mode: 'Markdown'
        })
    });

    return NextResponse.json({ success: true, orderId: order.id });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}