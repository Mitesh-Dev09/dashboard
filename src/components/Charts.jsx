import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const Charts = ({ transactions }) => {
  const chartData = transactions.map((t) => ({
    date: t.date,
    amount: t.amount,
  }));

  const categoryData = Object.values(
    transactions.reduce((acc, curr) => {
      if (!acc[curr.category]) {
        acc[curr.category] = { name: curr.category, value: 0 };
      }
      acc[curr.category].value += curr.amount;
      return acc;
    }, {})
  );

  return (
    <div className="charts">
      <div>
        <h3>Trend</h3>
        <LineChart width={400} height={200} data={chartData}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line dataKey="amount" stroke="#4facfe" />
        </LineChart>
      </div>

      <div>
        <h3>Category</h3>
        <PieChart width={300} height={200}>
          <Pie data={categoryData} dataKey="value" outerRadius={80}>
            {categoryData.map((_, index) => (
              <Cell key={index} fill="#00c6ff" />
            ))}
          </Pie>
        </PieChart>
      </div>
    </div>
  );
};

export default Charts;