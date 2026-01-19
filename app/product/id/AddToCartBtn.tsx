'use client';
import { useCart } from '@/lib/store/cart';
import { useState } from 'react';
import { Product } from '@/lib/types';

export default function AddToCartBtn({ product }: { product: Product }) {
  const cart = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    cart.addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image_url: product.image_url,
      quantity: 1
    });
    cart.toggleCart();
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <button 
      onClick={handleAdd}
      className="w-full bg-black text-white py-4 rounded-full font-medium hover:bg-gray-800 transition-all active:scale-95"
    >
      {added ? 'Added to Bag' : 'Add to Cart'}
    </button>
  );
}