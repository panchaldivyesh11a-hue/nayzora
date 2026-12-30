"use client";

import { useEffect, useState } from "react";

export default function CartPage() {
  const [product, setProduct] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const savedProduct = localStorage.getItem("nayzoraCart");

    if (savedProduct) {
      const item = JSON.parse(savedProduct);
      setProduct(item);
      setQuantity(item.quantity || 1);
    }
  }, []);

  if (!product) {
    return (
      <main className="min-h-screen bg-[#f8f5ef] p-10 text-black">
        <h1 className="text-3xl font-semibold">Your Cart is Empty</h1>
        <a href="/product" className="mt-6 inline-block underline">
          Continue Shopping
        </a>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f8f5ef] px-6 py-10 text-black">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-semibold">Shopping Cart</h1>
        <p className="mt-2 text-gray-500">NAYZORA</p>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <img
            src={product.image}
            alt={product.name}
            className="w-full bg-white object-contain"
          />

          <div>
            <h2 className="text-xl font-semibold">{product.name}</h2>

            <p className="mt-3">Price: ₹{product.price}</p>
            <p className="mt-2">Size: {product.size}</p>

            <div className="mt-6 flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="border px-4 py-2"
              >
                −
              </button>

              <span>{quantity}</span>

              <button
                onClick={() => setQuantity(quantity + 1)}
                className="border px-4 py-2"
              >
                +
              </button>
            </div>

            <p className="mt-8 text-xl font-semibold">
              Total: ₹{product.price * quantity}
            </p>

      <button
  onClick={() => window.location.href = "/checkout"}
  className="mt-6 w-full bg-black py-4 text-white"
>
  PROCEED TO CHECKOUT
</button>
          </div>
        </div>
      </div>
    </main>
  );
}