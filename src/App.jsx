import { useState, useEffect } from "react";
import SummaryCards from "./components/SummaryCards";
import TransactionTable from "./components/TransactionTable";
import Charts from "./components/Charts";
import RoleSwitcher from "./components/RoleSwitcher";
import Insights from "./components/Insights";
import { transactions as initialData } from "./data/transactions";

function App() {
  const [role, setRole] = useState("viewer");
  const [showForm, setShowForm] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [editId, setEditId] = useState(null);

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : initialData;
  });

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");

  const handleAdd = () => {
    if (!category.trim() || !amount || Number(amount) <= 0) {
      alert("Enter valid details");
      return;
    }

    if (editId) {

      setTransactions((prev) =>
        prev.map((t) =>
          t.id === editId
            ? {
                ...t,
                category: category.trim(),
                amount: Number(amount),
                type,
              }
            : t
        )
      );
    } else {
      
      const newTransaction = {
        id: Date.now(),
        date: new Date().toISOString().split("T")[0],
        amount: Number(amount),
        category: category.trim(),
        type,
      };

      setTransactions((prev) => [...prev, newTransaction]);
    }

    setCategory("");
    setAmount("");
    setType("income");
    setEditId(null);
    setShowForm(false);
  };

  const handleEdit = (t) => {
    setCategory(t.category);
    setAmount(t.amount);
    setType(t.type);
    setEditId(t.id);
    setShowForm(true);
  };

  const exportCSV = () => {
    const rows = [
      ["Date", "Amount", "Category", "Type"],
      ...transactions.map((t) => [t.date, t.amount, t.category, t.type]),
    ];

    const csv =
      "data:text/csv;charset=utf-8," +
      rows.map((e) => e.join(",")).join("\n");

    const link = document.createElement("a");
    link.href = encodeURI(csv);
    link.download = "transactions.csv";
    link.click();
  };

  const exportJSON = () => {
    const blob = new Blob(
      [JSON.stringify(transactions, null, 2)],
      { type: "application/json" }
    );

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "transactions.json";
    link.click();
  };

  return (
    <div
      className={`min-h-screen p-6 ${
        darkMode ? "bg-black text-white" : "bg-white text-black"
      }`}
    >
      <h1 className="text-3xl font-bold text-center mb-4">
        Finance Dashboard
      </h1>

      <div className="flex justify-between items-center mb-4">
        <RoleSwitcher role={role} setRole={setRole} />

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="bg-gray-700 px-3 py-1 rounded"
        >
          {darkMode ? " Light" : " Dark"}
        </button>
      </div>

      <SummaryCards transactions={transactions} />
      <Charts transactions={transactions} />
      <Insights transactions={transactions} />

      <div className="mt-4 flex gap-2">
        <button
          onClick={exportCSV}
          className="bg-purple-600 px-4 py-2 rounded hover:bg-purple-700"
        >
          Export CSV
        </button>

        <button
          onClick={exportJSON}
          className="bg-yellow-600 px-4 py-2 rounded hover:bg-yellow-700"
        >
          Export JSON
        </button>
      </div>

      {role === "admin" && (
        <div className="mt-4">
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700"
          >
            + Add Transaction
          </button>

          {showForm && (
            <div className="mt-4 p-4 bg-gray-900 rounded flex flex-wrap gap-2">
              <input
                type="text"
                placeholder="Category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="p-2 bg-gray-800 text-white rounded"
              />

              <input
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="p-2 bg-gray-800 text-white rounded"
              />

              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="p-2 bg-gray-800 text-white rounded"
              >
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>

              <button
                onClick={handleAdd}
                className="bg-green-600 px-4 py-2 rounded hover:bg-green-700"
              >
                {editId ? "Update" : "Add"}
              </button>
            </div>
          )}
        </div>
      )}
      <TransactionTable
        transactions={transactions}
        role={role}
        onEdit={handleEdit}
      />
    </div>
  );
}
export default App;