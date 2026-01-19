import IntroScene from '../components/intro/IntroScene';
import Navbar from '../components/Navbar';
import { createClient } from '../lib/supabase/server';
import Link from 'next/link';
import Image from 'next/image';

export default async function Home() {
  // FIX: Added 'await' here. Without this, 'products' will always be undefined.
  const supabase = await createClient();
  const { data: products } = await supabase
    .from('products')
    .select('*, brands(name)');

  return (
    <main className="bg-white text-black min-h-screen selection:bg-black selection:text-white">
      {/* 3D Intro - Ensure IntroScene has z-index 0 or pointer-events-none */}
      <IntroScene />
      
      <Navbar />
      
      {/* Hero Header - BOLD DRIPTRIP STYLE */}
      <section className="relative z-10 pt-40 pb-10 px-6 border-b border-black bg-white">
        <h1 className="text-[12vw] font-black uppercase leading-[0.8] tracking-tighter italic">
          New <br /> Drop &apos;26
        </h1>
        <div className="flex justify-between items-end mt-8">
          <p className="max-w-xs text-[10px] font-bold uppercase tracking-widest leading-relaxed">
            Exclusively sourced premium fragrances. <br /> Limited quantities only.
          </p>
          <span className="text-sm font-mono tracking-tighter">[ 01 — {products?.length || '00'} ]</span>
        </div>
      </section>

      {/* Grid - Fixed aspect ratio for Tailwind v4 */}
      <section className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-b border-black bg-white">
        {products?.map((product) => (
          <Link 
            href={`/product/${product.id}`} 
            key={product.id} 
            className="group border-r border-b border-black last:border-r-0 relative overflow-hidden h-[70vh]"
          >
            {product.image_url && (
              <Image 
                src={product.image_url} 
                alt={product.name} 
                fill 
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" 
              />
            )}
            
            {/* Overlay inspired by Driptrip Gallery */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
            
            <div className="absolute bottom-0 left-0 w-full p-4 bg-white/90 group-hover:bg-white transition-all duration-500">
              <h3 className="font-bold text-lg">{product.name}</h3>
              <p className="text-sm text-gray-600">${product.price}</p>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
