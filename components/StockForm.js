import { useState } from "react";

export default function StockForm({ onAdd }) {
  const [productName, setProductName] = useState("");
  const [batchNo, setBatchNo] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [quantity, setQuantity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({ productName, batchNo, expiryDate, quantity });
    setProductName(""); setBatchNo(""); setExpiryDate(""); setQuantity("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Product Name" value={productName} onChange={e => setProductName(e.target.value)} required />
      <input placeholder="Batch No" value={batchNo} onChange={e => setBatchNo(e.target.value)} />
      <input type="date" placeholder="Expiry Date" value={expiryDate} onChange={e => setExpiryDate(e.target.value)} />
      <input type="number" placeholder="Quantity" value={quantity} onChange={e => setQuantity(e.target.value)} required />
      <button type="submit">Add Stock</button>
    </form>
  );
}
