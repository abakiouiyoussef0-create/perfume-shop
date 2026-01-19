'use client';
import { useCart } from '@/lib/store/cart';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';

export default function Checkout() {
  const cart = useCart();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    
    const payload = {
      customer_name: formData.get('name'),
      customer_phone: formData.get('phone'),
      address: formData.get('address'),
      city: formData.get('city'),
      items: cart.items.map(i => ({ id: i.id, quantity: i.quantity }))
    };

    const res = await fetch('/api/orders', {
      method: 'POST',
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      cart.clearCart();
      router.push('/checkout/success');
    } else {
      alert('Order failed');
      setLoading(false);
    }
  };

  if (cart.items.length === 0) return <div className="pt-40 text-center">Your cart is empty</div>;

  return (
    <>
    <Navbar />
    <div className="pt-32 max-w-2xl mx-auto px-6 pb-20">
      <h1 className="text-3xl font-light mb-8">Secure Checkout (COD)</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
           <input name="name" placeholder="Full Name" required className="p-3 border rounded-lg bg-gray-50 focus:outline-black" />
           <input name="phone" placeholder="Phone Number" required className="p-3 border rounded-lg bg-gray-50 focus:outline-black" />
        </div>
        <input name="address" placeholder="Delivery Address" required className="w-full p-3 border rounded-lg bg-gray-50 focus:outline-black" />
        <input name="city" placeholder="City" required className="w-full p-3 border rounded-lg bg-gray-50 focus:outline-black" />
        
        <div className="bg-gray-50 p-6 rounded-xl mt-6">
           <div className="flex justify-between text-lg font-medium mb-2">
             <span>Total</span>
             <span>${cart.total().toFixed(2)}</span>
           </div>
           <p className="text-sm text-gray-500">You will pay cash upon delivery.</p>
        </div>

        <button disabled={loading} className="w-full bg-black text-white py-4 rounded-full font-medium hover:bg-gray-800 transition">
          {loading ? 'Processing...' : 'Place Order'}
        </button>
      </form>
    </div>
    </>
  );
}