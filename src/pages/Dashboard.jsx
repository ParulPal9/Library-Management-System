import { useNavigate } from "react-router-dom";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function Dashboard() {
  const navigate = useNavigate();

  const data = {
    labels: ["Books", "Users", "Issued", "Returned"],
    datasets: [
      {
        label: "Library Data",
        data: [120, 50, 20, 15],
        backgroundColor: [
          "#3b82f6",
          "#10b981",
          "#f59e0b",
          "#ef4444"
        ]
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top"
      },
      title: {
        display: true,
        text: "Library Statistics"
      }
    }
  };

  return (
    <div className="dashboard">

      <div className="sidebar">
        <h2>Library</h2>

        <ul>
          <li onClick={() => navigate("/dashboard")}>Dashboard</li>
          <li onClick={() => navigate("/books")}>Books</li>
          <li onClick={() => navigate("/users")}>Users</li>
          <li onClick={() => navigate("/issue")}>Issue Book</li>
          <li onClick={() => navigate("/return")}>Return Book</li>
          <li onClick={() => navigate("/reports")}>Reports</li>
          <li onClick={() => navigate("/")}>Logout</li>
        </ul>
      </div>

      <div className="main-content">
        <h1>Dashboard</h1>

        <div className="cards">

          <div className="card">
            <h3>Total Books</h3>
            <p>120</p>
          </div>

          <div className="card">
            <h3>Total Users</h3>
            <p>50</p>
          </div>

          <div className="card">
            <h3>Issued Books</h3>
            <p>20</p>
          </div>

          <div className="card">
            <h3>Returned Books</h3>
            <p>15</p>
          </div>

        </div>

        <div style={{ width: "700px", marginTop: "30px" }}>
          <Bar data={data} options={options} />
        </div>

      </div>

    </div>
  );
}

export default Dashboard;