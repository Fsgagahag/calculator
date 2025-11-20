import React, { useState } from "react";

export default function App() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");
  const [result, setResult] = useState(null);

  const calculate = () => {
    const A = parseFloat(amount);
    const R = parseFloat(rate) / 100;
    const Y = parseFloat(years);

    if (isNaN(A) || isNaN(R) || isNaN(Y)) {
      alert("Please fill all fields correctly");
      return;
    }

    const FV = A * Math.pow(1 + R, Y);
    setResult(FV.toFixed(2));
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-blue-100 to-blue-300 p-4">
      <div className="bg-white w-full max-w-md p-8 rounded-3xl shadow-2xl transform transition duration-300 hover:scale-[1.02]">
        
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
          Finance Calculator
        </h1>

        <div className="space-y-4">
          {/* Amount */}
          <div>
            <label className="block font-medium mb-1">Principal Amount</label>
            <input
              type="number"
              className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          {/* Rate */}
          <div>
            <label className="block font-medium mb-1">Interest Rate (%)</label>
            <input
              type="number"
              className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Enter rate"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
            />
          </div>

          {/* Years */}
          <div>
            <label className="block font-medium mb-1">Years</label>
            <input
              type="number"
              className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Enter years"
              value={years}
              onChange={(e) => setYears(e.target.value)}
            />
          </div>

          {/* Button */}
          <button
            onClick={calculate}
            className="w-full bg-blue-600 text-white py-3 rounded-xl text-lg font-semibold hover:bg-blue-700 transition"
          >
            Calculate
          </button>
        </div>

        {/* Result Box */}
        {result && (
          <div className="mt-6 p-4 bg-green-100 rounded-xl text-center shadow-inner">
            <p className="text-xl font-semibold text-green-700">
              Future Value: ₹{result}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
