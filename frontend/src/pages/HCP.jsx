import { useEffect, useState } from "react";
import api from "../api/api";
import { Link } from "react-router-dom";
const HCP = () => {
  const [hcps, setHcps] = useState([]);

  useEffect(() => {
    fetchHCPs();
  }, []);

  const fetchHCPs = async () => {
  try {
    const response = await api.get("/hcp/");

    console.log("Full Response:", response);
    console.log("Response Data:", response.data);

    setHcps(response.data);
  } catch (error) {
    console.error("API Error:", error);
  }
};
console.log("HCP State:", hcps);
  return (
    <div style={{ padding: "20px" }}>
      <h1>Healthcare Professionals</h1>

      <table
        border="1"
        cellPadding="10"
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "20px",
        }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Specialty</th>
            <th>Hospital</th>
            <th>City</th>
            <th>Email</th>
            <th>Phone</th>
          </tr>
        </thead>

        <tbody>
          {hcps.map((hcp) => (
            <tr key={hcp.id}>
              <td>{hcp.id}</td>
              <td>
  <Link to={`/hcp/${hcp.id}`}>
    {hcp.name}
  </Link>
</td>
              <td>{hcp.specialty}</td>
              <td>{hcp.hospital}</td>
              <td>{hcp.city}</td>
              <td>{hcp.email}</td>
              <td>{hcp.phone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default HCP;