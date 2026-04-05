import { useState } from "react";
export default function TransactionTable({
  transactions = [],
  role,
  onEdit,
}) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filteredData = transactions.filter((t) => {
    const matchSearch = t.category
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchFilter =
      filter === "all" ? true : t.type === filter;

    return matchSearch && matchFilter;
  });

  return (
    <div className="mt-10">
      <h2 className="text-xl font-semibold mb-4 border-b border-gray-700 pb-2">
        Transactions
      </h2>

      <div className="flex gap-4 mb-4">
        <input
          type="text"
          placeholder="Search category..."
          className="p-2 rounded bg-gray-800 text-white"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="p-2 rounded bg-gray-800 text-white"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      {filteredData.length === 0 ? (
        <p className="text-gray-400 mt-4">
          No transactions found
        </p>
      ) : (
        <table className="w-full text-left border border-gray-700">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="p-3">Date</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Category</th>
              <th className="p-3">Type</th>

              {role === "admin" && (
                <th className="p-3">Actions</th>
              )}
            </tr>
          </thead>

          <tbody>
            {filteredData.map((t) => (
              <tr
                key={t.id}
                className="border-t border-gray-700 hover:bg-gray-800 transition"
              >
                <td className="p-3">{t.date}</td>
                <td className="p-3">₹{t.amount}</td>
                <td className="p-3">{t.category}</td>

                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-sm ${
                      t.type === "income"
                        ? "bg-blue-600 text-white"
                        : "bg-blue-300 text-black"
                    }`}
                  >
                    {t.type}
                  </span>
                </td>

                {role === "admin" && (
                  <td className="p-3">
                    <button
                      onClick={() => onEdit(t)}
                      className="bg-yellow-500 px-3 py-1 rounded text-sm hover:bg-yellow-600"
                    >
                      Edit
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}