import { useState } from "react";

export default function BillForm({ stocks, onCreate }) {
  const [customerName, setCustomerName] = useState("");
  const [items, setItems] = useState([{ productName: "", quantity: 1, price: 0 }]);

  const handleItemChange = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;
    setItems(newItems);
  };

  const addItem = () => setItems([...items, { productName: "", quantity: 1, price: 0 }]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const totalAmount = items.reduce((acc, i) => acc + i.price * i.quantity, 0);
    onCreate({ customerName, items, totalAmount });
    setCustomerName(""); setItems([{ productName: "", quantity: 1, price: 0 }]);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Customer Name" value={customerName} onChange={e => setCustomerName(e.target.value)} required />
      {items.map((item, idx) => (
        <div key={idx}>
          <select value={item.productName} onChange={e => handleItemChange(idx, "productName", e.target.value)} required>
            <option value="">Select Product</option>
            {stocks.map(s => <option key={s._id} value={s.productName}>{s.productName}</option>)}
          </select>
          <input type="number" value={item.quantity} min="1" onChange={e => handleItemChange(idx, "quantity", +e.target.value)} />
          <input type="number" value={item.price} min="0" onChange={e => handleItemChange(idx, "price", +e.target.value)} />
        </div>
      ))}
      <button type="button" onClick={addItem}>Add Item</button>
      <button type="submit">Create Bill</button>
    </form>
  );
}
