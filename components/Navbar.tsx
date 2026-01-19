'use client';
import Link from 'next/link';
import { useCart } from '../lib/store/cart';
import { ShoppingBag, Search, Menu } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const cart = useCart();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-110 transition-all duration-500 px-6 py-4 ${
      scrolled ? "bg-white border-b border-black py-3" : "bg-transparent"
    }`}>
      <div className="max-w-450 mx-auto flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Menu className="w-6 h-6 cursor-pointer" />
          <Search className="w-5 h-5 hidden md:block cursor-pointer" />
        </div>

        <Link href="/" className="text-2xl font-black tracking-tighter uppercase italic">
          YF PERFUMES
        </Link>

        <div className="flex items-center gap-6">
          <div className="relative cursor-pointer group" onClick={cart.toggleCart}>
            <ShoppingBag className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 bg-black text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
              {cart.items.length}
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}