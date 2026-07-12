import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";

const HCPDetails = () => {

  const { id } = useParams();

  const [hcp, setHcp] = useState(null);
  const [interactions, setInteractions] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const hcpRes = await api.get(`/hcp/${id}`);
      setHcp(hcpRes.data);

      const interactionRes = await api.get("/interaction/");

      const filtered = interactionRes.data.filter(
        (item) => item.hcp_id === Number(id)
      );

      setInteractions(filtered);

    } catch (err) {
      console.log(err);
    }
  };

  if (!hcp) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "30px" }}>

      <h1>{hcp.name}</h1>

      <hr />

      <p><b>Hospital:</b> {hcp.hospital}</p>

      <p><b>Specialty:</b> {hcp.specialty}</p>

      <p><b>City:</b> {hcp.city}</p>

      <p><b>Email:</b> {hcp.email}</p>

      <p><b>Phone:</b> {hcp.phone}</p>

      <br />

      <h2>Interaction History</h2>

      <table
        border="1"
        cellPadding="10"
        style={{
          width: "100%",
          borderCollapse: "collapse"
        }}
      >

        <thead>

          <tr>

            <th>Date</th>

            <th>Type</th>

            <th>Sentiment</th>

            <th>Outcome</th>

          </tr>

        </thead>

        <tbody>

          {interactions.map((item) => (

            <tr key={item.id}>

              <td>{item.interaction_date}</td>

              <td>{item.interaction_type}</td>

              <td>{item.sentiment}</td>

              <td>{item.outcomes}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
};

export default HCPDetails;