import { useEffect, useState } from "react";
import api from "../api/api";

const CreateInteraction = () => {

    const [hcps, setHcps] = useState([]);

    const [form, setForm] = useState({
        hcp_id: "",
        interaction_type: "",
        interaction_date: "",
        interaction_time: "",
        attendees: "",
        topics_discussed: "",
        materials_shared: "",
        samples_distributed: "",
        sentiment: "",
        outcomes: "",
        follow_up_actions: ""
    });

    useEffect(() => {
        fetchHCPs();
    }, []);

    const fetchHCPs = async () => {
        const res = await api.get("/hcp/");
        setHcps(res.data);
    };

    const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
        ...form,
        [name]: name === "hcp_id" ? Number(value) : value,
    });
};

    const handleSubmit = async (e) => {
  e.preventDefault();
  

  try {
    console.log(form);
    await api.post("/interaction/", form);

    alert("Interaction Added Successfully");

    setForm({
      hcp_id: "",
      interaction_type: "",
      interaction_date: "",
      interaction_time: "",
      attendees: "",
      topics_discussed: "",
      materials_shared: "",
      samples_distributed: "",
      sentiment: "",
      outcomes: "",
      follow_up_actions: "",
    });

  } catch (err) {
    console.log(err);
    alert("Error adding interaction");
  }
};

    return (

        <div style={{padding:"20px"}}>

            <h1>Create Interaction</h1>

            <form onSubmit={handleSubmit}>

                <select
                    name="hcp_id"
                    value={form.hcp_id}
                    onChange={handleChange}
                >

                    <option value="">Select HCP</option>

                    {
                        hcps.map((hcp)=>(
                            <option
                                key={hcp.id}
                                value={hcp.id}
                            >
                                {hcp.name}
                            </option>
                        ))
                    }

                </select>

                <br/><br/>

                <input
                    type="text"
                    placeholder="Interaction Type"
                    name="interaction_type"
                    onChange={handleChange}
                />

                <br/><br/>

                <input
                    type="date"
                    name="interaction_date"
                    onChange={handleChange}
                />

                <br/><br/>

                <input
                    type="time"
                    name="interaction_time"
                    onChange={handleChange}
                />

                <br/><br/>

                <textarea
                    placeholder="Attendees"
                    name="attendees"
                    onChange={handleChange}
                />

                <br/><br/>

                <textarea
                    placeholder="Topics Discussed"
                    name="topics_discussed"
                    onChange={handleChange}
                />

                <br/><br/>

                <textarea
                    placeholder="Materials Shared"
                    name="materials_shared"
                    onChange={handleChange}
                />

                <br/><br/>

                <textarea
                    placeholder="Samples Distributed"
                    name="samples_distributed"
                    onChange={handleChange}
                />

                <br/><br/>

                <input
                    type="text"
                    placeholder="Sentiment"
                    name="sentiment"
                    onChange={handleChange}
                />

                <br/><br/>

                <textarea
                    placeholder="Outcome"
                    name="outcomes"
                    onChange={handleChange}
                />

                <br/><br/>

                <textarea
                    placeholder="Follow Up"
                    name="follow_up_actions"
                    onChange={handleChange}
                />

                <br/><br/>

                <button type="submit">

                    Save Interaction

                </button>

            </form>

        </div>

    );
};

export default CreateInteraction;