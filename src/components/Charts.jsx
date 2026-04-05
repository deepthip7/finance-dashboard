import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

export default function Charts({ transactions }) {

  const axisColor = "#9ca3af";   
  const gridColor = "#6b7280";   
  const lineColor = "#461ef6";   

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const pieData = [
    { name: "Income", value: income },
    { name: "Expense", value: expense },
  ];

  const COLORS = ["#3b82f6", "#93c5fd"];

  const expenseData = transactions
    .filter((t) => t.type === "expense")
    .map((t) => ({
      date: t.date,
      amount: t.amount,
    }));

  return (
    <div className="mt-10 grid md:grid-cols-2 gap-6">

      <div className="flex justify-center">
        <PieChart width={300} height={300}>
          <Pie data={pieData} dataKey="value" outerRadius={100} label>
            {pieData.map((entry, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Pie>

          <Tooltip />
        </PieChart>
      </div>

      <div className="flex flex-col items-center">
        <h2 className="mb-2 text-lg font-semibold">
          Expense Over Time
        </h2>

        <LineChart width={400} height={300} data={expenseData}>
          <CartesianGrid stroke={gridColor} />

          <XAxis dataKey="date" stroke={axisColor} />
          <YAxis stroke={axisColor} />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="amount"
            stroke={lineColor}  
            strokeWidth={3}
            dot={{
              fill: lineColor,
              stroke: "#000",   
              strokeWidth: 2,
              r: 5
            }}
          />
        </LineChart>
      </div>
    </div>
  );
}