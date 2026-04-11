import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {

  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    axios.get("http://localhost:8081/food")
      .then(res => setData(res.data));
  };

  const updateStatus = (id, status) => {
    axios.put(`http://localhost:8081/food/${id}`, { status })
      .then(() => fetchData());
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Admin Dashboard</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Food</th>
            <th>Qty</th>
            <th>City</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.foodType}</td>
              <td>{item.quantity} {item.unit}</td>
              <td>{item.city}</td>
              <td>{item.status}</td>

              <td>
                <button onClick={() => updateStatus(item.id, "Approved")}>
                  Approve
                </button>

                <button onClick={() => updateStatus(item.id, "Completed")}>
                  Complete
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}

export default Dashboard;