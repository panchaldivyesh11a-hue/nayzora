"use client";

import { useState } from "react";

export default function CheckoutPage() {
  const [payment, setPayment] = useState("COD");

  return (
    <main className="min-h-screen bg-[#f8f5ef] p-6 text-black">
      <div className="mx-auto max-w-2xl bg-white p-6">
        <h1 className="text-3xl font-bold">NAYZORA</h1>
        <h2 className="mt-6 text-2xl font-semibold">Checkout</h2>

        <div className="mt-6 space-y-4">
          <input className="w-full border p-3" placeholder="Full Name" />
          <input className="w-full border p-3" placeholder="Mobile Number" />
          <input className="w-full border p-3" placeholder="Delivery Address" />
          <input className="w-full border p-3" placeholder="City" />
          <input className="w-full border p-3" placeholder="PIN Code" />

          <h2 className="pt-4 text-xl font-semibold">Select Payment Method</h2>

          <label className="flex gap-3 border p-4">
            <input
              type="radio"
              checked={payment === "COD"}
              onChange={() => setPayment("COD")}
            />
            Cash on Delivery
          </label>

          <label className="flex gap-3 border p-4">
            <input
              type="radio"
              checked={payment === "ONLINE"}
              onChange={() => setPayment("ONLINE")}
            />
            Online Payment (UPI / Google Pay / PhonePe / Card)
          </label>

          <button
            onClick={() => alert("Payment Gateway will be connected next.")}
            className="w-full bg-black p-4 text-white"
          >
            PLACE ORDER
          </button>
        </div>
      </div>
    </main>
  );
}
