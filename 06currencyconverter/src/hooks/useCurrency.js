import { useEffect, useState } from "react";
import { getRates } from "../services/currencyApi";

export function useCurrency() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [rates, setRates] = useState({});
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchRates();
  }, [from]);

  async function fetchRates() {
    setLoading(true);
    const data = await getRates(from);
    console.log(data);
    setRates(data);
    setLoading(false);
  }

  function convert() {
    if (!rates[to]) return;
    setResult(`${amount} ${from} = ${(amount * rates[to]).toFixed(2)} ${to}`);
  }

  return {
    amount,
    setAmount,
    from,
    to,
    setFrom,
    setTo,
  currencies: Object.keys(rates || {}),

    result,
    loading,
    convert,
  };
}
