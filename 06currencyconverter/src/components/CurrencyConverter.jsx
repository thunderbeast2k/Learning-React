import { useCurrency } from "../hooks/useCurrency";
import CurrencyInput from "./CurrencyInput";
import Loader from "./Loader";

export default function CurrencyConverter() {
  
  const {
    amount,
    setAmount,
    from,
    to,
    setFrom,
    setTo,
    currencies,
    result,
    loading,
    convert,
  } = useCurrency();
   
  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
      <h1 className="text-3xl font-bold text-center mb-6">💱 Currency Converter</h1>

      <CurrencyInput amount={amount} setAmount={setAmount} />

      <div className="grid grid-cols-2 gap-4 my-4">
        <select value={from} onChange={(e) => setFrom(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2 bg-white text-black focus:ring-2 focus:ring-indigo-400 outline-none">
          {currencies?.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>

        <select value={to} onChange={(e) => setTo(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2 bg-white text-black focus:ring-2 focus:ring-indigo-400 outline-none">
          {currencies.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>

      <button onClick={convert} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-semibold transition mt-4">
        Convert
      </button>

      <div className="mt-4 text-center">
        {loading ? <Loader /> : result && <h2 className="text-xl font-bold">{result}</h2>}
      </div>
    </div>
  );
}
