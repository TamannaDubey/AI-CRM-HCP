import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";

const EditInteraction = () => {

    const { id } = useParams();

    const navigate = useNavigate();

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
        fetchInteraction();
    }, []);

    // Load HCP list
    const fetchHCPs = async () => {
        try {
            const res = await api.get("/hcp/");
            setHcps(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    // Load interaction by ID
    const fetchInteraction = async () => {

        try {

            const res = await api.get(`/interaction/${id}`);

            setForm(res.data);

        } catch (err) {

            console.log(err);

        }

    };

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await api.put(`/interaction/${id}`, form);

            alert("Interaction Updated Successfully");

            navigate("/interactions");

        } catch (err) {

            console.log(err);

            alert("Update Failed");

        }

    };

    return (

        <div style={{ padding: "20px" }}>

            <h1>Edit Interaction</h1>

            <form onSubmit={handleSubmit}>

                <select
                    name="hcp_id"
                    value={form.hcp_id}
                    onChange={handleChange}
                >

                    <option value="">Select HCP</option>

                    {hcps.map((hcp) => (

                        <option
                            key={hcp.id}
                            value={hcp.id}
                        >
                            {hcp.name}
                        </option>

                    ))}

                </select>

                <br /><br />

                <input
                    type="text"
                    name="interaction_type"
                    value={form.interaction_type}
                    onChange={handleChange}
                    placeholder="Interaction Type"
                />

                <br /><br />

                <input
                    type="date"
                    name="interaction_date"
                    value={form.interaction_date}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="time"
                    name="interaction_time"
                    value={form.interaction_time}
                    onChange={handleChange}
                />

                <br /><br />

                <textarea
                    name="attendees"
                    value={form.attendees}
                    onChange={handleChange}
                    placeholder="Attendees"
                />

                <br /><br />

                <textarea
                    name="topics_discussed"
                    value={form.topics_discussed}
                    onChange={handleChange}
                    placeholder="Topics Discussed"
                />

                <br /><br />

                <textarea
                    name="materials_shared"
                    value={form.materials_shared}
                    onChange={handleChange}
                    placeholder="Materials Shared"
                />

                <br /><br />

                <textarea
                    name="samples_distributed"
                    value={form.samples_distributed}
                    onChange={handleChange}
                    placeholder="Samples Distributed"
                />

                <br /><br />

                <input
                    type="text"
                    name="sentiment"
                    value={form.sentiment}
                    onChange={handleChange}
                    placeholder="Sentiment"
                />

                <br /><br />

                <textarea
                    name="outcomes"
                    value={form.outcomes}
                    onChange={handleChange}
                    placeholder="Outcomes"
                />

                <br /><br />

                <textarea
                    name="follow_up_actions"
                    value={form.follow_up_actions}
                    onChange={handleChange}
                    placeholder="Follow Up Actions"
                />

                <br /><br />

                <button type="submit">

                    Update Interaction

                </button>

            </form>

        </div>

    );

};

export default EditInteraction;