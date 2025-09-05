import React from "react";
import { ShieldCheck, RefreshCw, ArrowUpCircle } from "lucide-react";

const InvestmentInfo: React.FC = () => {
  return (
    <section className="py-8 px-6 bg-white rounded-2xl shadow-lg max-w-xl mx-auto border border-gray-200">
      {/* Heading */}
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        A Smarter Way to Grow Your Money
      </h2>

      {/* Description */}
      <p className="text-gray-600 leading-relaxed mb-6">
        At <span className="font-semibold">Fortivia Capital</span>, we believe 
        smart investing should be <span className="font-semibold">simple, safe, and rewarding</span>.  
        That’s why we designed short-term plans that give you{" "}
        <span className="font-semibold">predictable daily growth</span> and a{" "}
        <span className="font-semibold">guaranteed payout</span> in just days 
        without the risks of long-term lockups.
      </p>

      {/* Trust Statement */}
      <div className="bg-gray-50 border-l-4 border-green-500 p-4 rounded-lg mb-6">
        <p className="text-gray-700 text-sm">
          ✅ <span className="font-semibold">Your returns are protected.</span>  
          If your daily payout is delayed, we don’t just apologize — we 
          <span className="font-semibold"> add +1% bonus interest automatically</span>, 
          with full refund access available anytime.
        </p>
      </div>

      {/* Key Points */}
      <ul className="space-y-4 mb-6">
        <li className="flex items-start space-x-3">
          <ShieldCheck className="w-6 h-6 text-green-600 shrink-0" />
          <p className="text-gray-700">
            <span className="font-semibold">Withdraw capital + profit </span> 
            once your <span className="font-semibold">investment period is over</span> — no hidden waiting period.
          </p>
        </li>
        <li className="flex items-start space-x-3">
          <RefreshCw className="w-6 h-6 text-blue-600 shrink-0" />
          <p className="text-gray-700">
            <span className="font-semibold">Reinvest and multiply</span>:  
            continue for up to <span className="font-semibold">2 cycles</span> on each capital deposited for 
            <span className="font-semibold"> compounding growth</span>.
          </p>
        </li>
        <li className="flex items-start space-x-3">
          <ArrowUpCircle className="w-6 h-6 text-indigo-600 shrink-0" />
          <p className="text-gray-700">
            <span className="font-semibold">Perfect for new investors</span> seeking{" "}
            <span className="font-semibold">low-risk, short-term profit</span> with 
            the confidence of a transparent process.
          </p>
        </li>
      </ul>

      {/* Closing Line */}
      <p className="text-gray-700 font-medium">
        🌟 With Fortivia Capital, every investment is a step toward{" "}
        <span className="text-green-600 font-bold">secure growth</span>,  
        backed by guarantees you can trust.
      </p>
    </section>
  );
};

export default InvestmentInfo;
