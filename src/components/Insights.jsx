const Insights = ({ transactions }) => {
  const categorySpend = {};

  transactions.forEach((t) => {
    if (t.type === "expense") {
      categorySpend[t.category] =
        (categorySpend[t.category] || 0) + t.amount;
    }
  });

  const highest = Object.entries(categorySpend).sort(
    (a, b) => b[1] - a[1]
  )[0];

  return (
    <div className="insights">
      <h3>Insights</h3>

      {highest ? (
        <p>
          Highest spending: <b>{highest[0]}</b> (₹{highest[1]})
        </p>
      ) : (
        <p>No data available</p>
      )}
    </div>
  );
};

export default Insights;