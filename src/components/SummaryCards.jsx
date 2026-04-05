export default function SummaryCards({ transactions }) {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  const data = [
    { title: "Income", amount: income, color: "bg-blue-700" },
    { title: "Expense", amount: expense, color: "bg-yellow-600" },
    { title: "Balance", amount: balance, color: "bg-pink-400" },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6 mt-10">
      {data.map((item, index) => (
        <div
          key={index}
          className={`p-6 rounded-2xl text-white shadow-lg transform hover:scale-105 transition duration-300 ${item.color}`}
        >
          <h2 className="text-lg">{item.title}</h2>
          <p className="text-2xl font-bold mt-2">₹{item.amount}</p>
        </div>
      ))}
    </div>
  );
}