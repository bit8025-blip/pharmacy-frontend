import { useEffect, useState } from "react";
import { fetchStocks, addStock, deleteStock } from "../utils/api";
import StockForm from "../components/StockForm";

export default function StockPage() {
  const [stocks, setStocks] = useState([]);

  const loadStocks = async () => {
    const res = await fetchStocks();
    setStocks(res.data);
  };

  useEffect(() => { loadStocks(); }, []);

  const handleAdd = async (stock) => {
    await addStock(stock);
    loadStocks();
  };

  const handleDelete = async (id) => {
    await deleteStock(id);
    loadStocks();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Stock Management</h1>
      <StockForm onAdd={handleAdd} />
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th><th>Batch</th><th>Expiry</th><th>Qty</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {stocks.map(s => (
            <tr key={s._id}>
              <td>{s.productName}</td>
              <td>{s.batchNo}</td>
              <td>{new Date(s.expiryDate).toLocaleDateString()}</td>
              <td>{s.quantity}</td>
              <td><button onClick={() => handleDelete(s._id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
