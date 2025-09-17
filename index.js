import Link from "next/link";

export default function Dashboard() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Pharmacy Dashboard</h1>
      <ul>
        <li><Link href="/stock">Stock Management</Link></li>
        <li><Link href="/bills">Billing</Link></li>
        <li><Link href="/reports">Reports</Link></li>
        <li><Link href="/settings">Settings</Link></li>
      </ul>
    </div>
  );
}
