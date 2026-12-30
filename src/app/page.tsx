
"use client";

import { useState } from "react";

export default function CheckoutPage() {
  const [payment, setPayment] = useState("COD");

  return (
    <main className="min-h-screen bg-[#f8f5ef] px-4 py-10 text-black">
      <div className="mx-auto max-w-2xl bg-white p-6 md:p-10">

        <div className="text-center">
          <h1 className="font-serif text-4xl tracking-widest">
            NAYZORA
          </h1>
          <p className="mt-2 text-xs tracking-widest">
            WOMEN'S WESTERN WEAR
          </p>
        </div>

        <h2 className="mt-10 text-2xl font-semibold">
          Checkout
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Enter your delivery details
        </p>

        <form
          className="mt-6 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();

            if (payment === "COD") {
              alert("COD order process will be connected next.");
            } else {
              alert("Online payment gateway needs to be connected.");
            }
          }}
        >
          <input
            required
            className="w-full border p-4"
            placeholder="Full Name"
          />

          <input
            required
            type="tel"
            pattern="[0-9]{10}"
            className="w-full border p-4"
            placeholder="Mobile Number"
          />

          <textarea
            required
            className="w-full border p-4"
            placeholder="Full Delivery Address"
          />

          <input
            required
            className="w-full border p-4"
            placeholder="City"
          />

          <input
            required
            type="text"
            pattern="[0-9]{6}"
            className="w-full border p-4"
            placeholder="PIN Code"
          />

          <h2 className="pt-6 text-xl font-semibold">
            Select Payment Method
          </h2>

          <div className="space-y-3">

            {[
              { id: "COD", title: "Cash on Delivery", detail: "Pay when your order arrives" },
              { id: "UPI", title: "UPI Payment", detail: "Pay using any UPI app" },
              { id: "GPAY", title: "Google Pay", detail: "Pay through Google Pay" },
              { id: "PHONEPE", title: "PhonePe", detail: "Pay through PhonePe" },
              { id: "PAYTM", title: "Paytm", detail: "Pay through Paytm" },
              { id: "CARD", title: "Debit / Credit Card", detail: "Visa, Mastercard and more" },
            ].map((item) => (
              <label
                key={item.id}
                className={`flex cursor-pointer items-center gap-4 border p-4 ${
                  payment === item.id
                    ? "border-black bg-[#f8f5ef]"
                    : "border-gray-200"
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={payment === item.id}
                  onChange={() => setPayment(item.id)}
                />

                <div>
                  <p className="font-semibold">{item.title}</p>
                  <p className="mt-1 text-xs text-gray-500">
                    {item.detail}
                  </p>
                </div>
              </label>
            ))}

          </div>

          <button
            type="submit"
            className="mt-6 w-full bg-black py-4 text-sm tracking-widest text-white"
          >
            PLACE ORDER
          </button>

        </form>

        <p className="mt-6 text-center text-xs text-gray-400">
          SECURE CHECKOUT | NAYZORA
        </p>

      </div>
    </main>
  );
}
