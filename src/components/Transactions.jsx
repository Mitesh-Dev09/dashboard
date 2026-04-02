import { useState } from "react";

const Transactions = ({
  transactions,
  setTransactions,
  role,
  search,
  setSearch,
}) => {
  const [form, setForm] = useState({
    amount: "",
    category: "",
    type: "expense",
  });

  const generateId = () => Date.now();

  const handleAdd = () => {
    if (!form.amount || !form.category) return;

    const newTx = {
      id: generateId(),
      date: new Date().toISOString().split("T")[0],
      ...form,
      amount: Number(form.amount),
    };

    setTransactions([...transactions, newTx]);

    setForm({ amount: "", category: "", type: "expense" });
  };

  const filtered = transactions.filter((t) =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h3>Transactions</h3>

      <input
        placeholder="Search category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {role === "admin" && (
        <div className="form">
          <input
            placeholder="Amount"
            value={form.amount}
            onChange={(e) =>
              setForm({ ...form, amount: e.target.value })
            }
          />

          <input
            placeholder="Category"
            value={form.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value })
            }
          />

          <select
            value={form.type}
            onChange={(e) =>
              setForm({ ...form, type: e.target.value })
            }
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

          <button className="btn" onClick={handleAdd}>
            ➕ Add
          </button>
        </div>
      )}

      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Type</th>
          </tr>
        </thead>

        <tbody>
          {filtered.length > 0 ? (
            filtered.map((t) => (
              <tr key={t.id}>
                <td>{t.date}</td>
                <td>₹{t.amount}</td>
                <td>{t.category}</td>
                <td>{t.type}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No transactions found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Transactions;