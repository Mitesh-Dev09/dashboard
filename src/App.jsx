import { useState, useEffect } from "react";
import { transactionsData } from "./data/mockData";
import Navbar from "./components/Navbar";
import SummaryCards from "./components/SummaryCards";
import Charts from "./components/Charts";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";

function App() {
  const [transactions, setTransactions] = useState(transactionsData);
  const [role, setRole] = useState("viewer");
  const [search, setSearch] = useState("");
  const [theme, setTheme] = useState("light");

  // Apply theme
  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <div className="container">
      <Navbar
        role={role}
        setRole={setRole}
        theme={theme}
        setTheme={setTheme}
      />

      <SummaryCards transactions={transactions} />
      <Charts transactions={transactions} />

      <Transactions
        transactions={transactions}
        setTransactions={setTransactions}
        role={role}
        search={search}
        setSearch={setSearch}
      />

      <Insights transactions={transactions} />
    </div>
  );
}

export default App;