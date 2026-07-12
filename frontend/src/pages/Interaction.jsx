import { useEffect, useState } from "react";
import api from "../api/api";
import { Link } from "react-router-dom";


const Interaction = () => {
  const [interactions, setInteractions] = useState([]);

  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
 
  useEffect(() => {
    fetchInteractions();
}, []);



const deleteInteraction = async (id) => {

    const confirmDelete = window.confirm(
        "Delete this interaction?"
    );

    if (!confirmDelete) return;

    try {

        await api.delete(`/interaction/${id}`);

        alert("Deleted Successfully");

        fetchInteractions();

    }

    catch(err){

        console.log(err);

    }

};





  const generateSummary = async (interaction) => {
  try {
    setLoading(true);

    const text = `
Interaction Type: ${interaction.interaction_type}

Attendees: ${interaction.attendees}

Topics: ${interaction.topics_discussed}

Materials: ${interaction.materials_shared}

Outcome: ${interaction.outcomes}

Follow Up: ${interaction.follow_up_actions}
`;

    const res = await api.post(
      `/summary/?text=${encodeURIComponent(text)}`
    );

    setSummary(res.data.summary);

  } catch (err) {
    console.log(err);
    alert("Failed to generate summary");
  } finally {
    setLoading(false);
  }
};
  const fetchInteractions = async () => {
    try {
        const res = await api.get("/interaction/");

        console.log("API Response:", res.data);

        setInteractions(res.data);

    } catch (err) {
        console.log(err);
    }
};

  useEffect(() => {
    console.log("State Updated:", interactions);
  }, [interactions]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Interactions</h1>
      <input
    type="text"
    placeholder="Search Doctor..."

    value={search}

    onChange={(e)=>setSearch(e.target.value)}

    style={{
        padding:"10px",
        width:"300px",
        marginBottom:"20px"
    }}
/>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>HCP Name</th>
            <th>Type</th>
            <th>Date</th>
            <th>Sentiment</th>
            <th>AI Summary</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
  {interactions
    .filter((item) =>
      item.hcp_name
        ?.toLowerCase()
        .includes(search.toLowerCase())
    )
    .map((item) => (
      <tr key={item.id}>
        <td>{item.id}</td>
        <td>{item.hcp_name}</td>
        <td>{item.interaction_type}</td>
        <td>{item.interaction_date}</td>
        <td>{item.sentiment}</td>

        <td>
          <button onClick={() => generateSummary(item)}>
            AI Summary
          </button>
        </td>

        <td>
          <Link to={`/edit-interaction/${item.id}`}>
            <button>Edit</button>
          </Link>

          <button onClick={() => deleteInteraction(item.id)}>
            Delete
          </button>
        </td>
      </tr>
    ))}
</tbody>
      </table>
      {loading && <p>Generating AI Summary...</p>}

{summary && (
    <div
        style={{
            marginTop: 30,
            padding: 20,
            border: "1px solid #ccc",
            borderRadius: 10,
            background: "#f8f8f8"
        }}
    >
        <h3>AI Summary</h3>

        <p>{summary}</p>
    </div>
)}
    </div>
  );
};

export default Interaction;