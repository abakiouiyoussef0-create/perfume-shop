import Link from 'next/link';

export default function Success() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <h1 className="text-4xl font-bold mb-4">Order Confirmed!</h1>
      <p className="text-gray-600 mb-8">We have received your order. You will pay on delivery.</p>
      <Link href="/" className="bg-black text-white px-8 py-3 rounded-full">Back to Shop</Link>
    </div>
  )
}