export default function CurrencyInput({ amount, setAmount }) {
  return (
    <div className="mb-4">
      <label className="block text-gray-600 mb-1">Amount</label>
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
      />
    </div>
  );
}
