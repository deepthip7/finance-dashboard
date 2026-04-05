export default function Insights({ transactions }) {
  const expenses = transactions.filter((t) => t.type === "expense");

  const totalExpense = expenses.reduce((a, b) => a + b.amount, 0);

  const categoryMap = {};
  expenses.forEach((t) => {
    categoryMap[t.category] =
      (categoryMap[t.category] || 0) + t.amount;
  });

  const highestCategory =
    Object.keys(categoryMap).length > 0
      ? Object.keys(categoryMap).reduce((a, b) =>
          categoryMap[a] > categoryMap[b] ? a : b
        )
      : "N/A";

  return (
    <div className="mt-10 p-6 bg-gray-900 rounded-xl text-white">
  <h2 className="text-xl font-semibold mb-4">Insights</h2>

  <p>💸 Total Expense: ₹{totalExpense}</p>
  <p>🔥 Highest Spending: {highestCategory}</p>

  <p className="mt-2 text-gray-300">
    💡 Tip: Try reducing spending in {highestCategory} to improve savings.
  </p>
 </div>
  );
}