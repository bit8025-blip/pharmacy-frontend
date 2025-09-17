import { useEffect, useState } from "react";
import { fetchStocks, createBill, fetchBills } from "../utils/api";
import BillForm from "../components/BillForm";

export default function BillsPage() {
  const [stocks, setStocks] = useState([]);
  const [bills, setBills] = useState([]);

  useEffect(() => {
    const load = async () => {
      setStocks((await fetchStocks()).data);
      setBills((await fetchBills()).data);
    };
    load();
  }, []);

  const handleCreateBill = async (bill) => {
    await createBill(bill);
    setBills((await fetchBills()).data);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Billing</h1>
      <BillForm stocks={stocks} onCreate={handleCreateBill} />
      <h2>Recent Bills</h2>
      <ul>
        {bills.map(b => <li key={b._id}>{b.customerName} - ₹{b.totalAmount}</li>)}
      </ul>
    </div>
  );
}
