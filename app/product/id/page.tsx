import { createClient } from '@/lib/supabase/server';
import Navbar from '@/components/Navbar';
import VotingSystem from '@/components/VotingSystem';
import Image from 'next/image';
import AddToCartBtn from './AddToCartBtn'; // We'll make this small component

export default async function ProductPage({ params }: { params: { id: string } }) {
  const supabase = createClient();
  const { data: product } = await supabase
    .from('products')
    .select('*, brands(name)')
    .eq('id', params.id)
    .single();

  if (!product) return <div>Product not found</div>;

  return (
    <div className="bg-white min-h-screen">
      <Navbar />
      <div className="pt-32 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Image */}
        <div className="aspect-square relative bg-gray-50 rounded-3xl overflow-hidden">
             {product.image_url && <Image src={product.image_url} alt={product.name} fill className="object-cover" />}
        </div>

        {/* Details */}
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-gray-500 mb-2">{product.brands?.name}</h2>
          <h1 className="text-4xl font-semibold mb-6">{product.name}</h1>
          <p className="text-2xl mb-8">${product.price}</p>
          
          <AddToCartBtn product={product} />

          <div className="mt-12">
            <h3 className="text-lg font-medium mb-6">Community Votes</h3>
            <VotingSystem votes={product.votes} />
          </div>
        </div>
      </div>
    </div>
  );
}