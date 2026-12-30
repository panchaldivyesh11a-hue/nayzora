"use client";

import { useState } from "react";

export default function CheckoutPage() {
  const [payment, setPayment] = useState("COD");

  return (
    <main className="min-h-screen bg-[#f8f5ef] px-6 py-10 text-black">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold">Checkout</h1>
        <p className="mt-2">NAYZORA — Complete Your Order</p>

        <div className="mt-8 space-y-4 bg-white p-6">
          <h2 className="text-xl font-semibold">Delivery Details</h2>

          <input className="w-full border p-3" placeholder="Full Name" />
          <input className="w-full border p-3" placeholder="Mobile Number" />
          <input className="w-full border p-3" placeholder="Email Address" />
          <textarea className="w-full border p-3" placeholder="Full Delivery Address" rows={3} />
          <input className="w-full border p-3" placeholder="City" />
          <input className="w-full border p-3" placeholder="PIN Code" />

          <h2 className="pt-4 text-xl font-semibold">Payment Method</h2>

          <label className="block border p-3">
            <input
              type="radio"
              checked={payment === "COD"}
              onChange={() => setPayment("COD")}
            />{" "}
            Cash on Delivery
          </label>

          <label className="block border p-3">
            <input
              type="radio"
              checked={payment === "ONLINE"}
              onChange={() => setPayment("ONLINE")}
            />{" "}
            Online Payment
          </label>

          <button
            onClick={() => alert("Checkout form ready! Payment integration is pending.")}
            className="w-full bg-black py-4 text-white"
          >
            PLACE ORDER
          </button>
        </div>
      </div>
    </main>
  );
}