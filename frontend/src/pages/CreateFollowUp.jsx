import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

const CreateFollowUp = () => {

    const navigate = useNavigate();

    const [hcps, setHcps] = useState([]);

    const [form, setForm] = useState({

        hcp_id: "",

        followup_date: "",

        purpose: "",

        status: "Pending"

    });

    useEffect(() => {

        fetchHCPs();

    }, []);

    const fetchHCPs = async () => {

        const res = await api.get("/hcp/");

        setHcps(res.data);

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

            await api.post("/followup/", form);

            alert("Follow Up Added");

            navigate("/followups");

        }

        catch (err) {

            console.log(err);

        }

    };

    return (

        <div style={{ padding: "20px" }}>

            <h1>Create Follow Up</h1>

            <form onSubmit={handleSubmit}>

                <select

                    name="hcp_id"

                    value={form.hcp_id}

                    onChange={handleChange}

                >

                    <option value="">Select Doctor</option>

                    {

                        hcps.map((hcp) => (

                            <option

                                key={hcp.id}

                                value={hcp.id}

                            >

                                {hcp.name}

                            </option>

                        ))

                    }

                </select>

                <br /><br />

                <input

                    type="date"

                    name="followup_date"

                    value={form.followup_date}

                    onChange={handleChange}

                />

                <br /><br />

                <input

                    type="text"

                    placeholder="Purpose"

                    name="purpose"

                    value={form.purpose}

                    onChange={handleChange}

                />

                <br /><br />

                <select

                    name="status"

                    value={form.status}

                    onChange={handleChange}

                >

                    <option>Pending</option>

                    <option>Completed</option>

                </select>

                <br /><br />

                <button type="submit">

                    Save

                </button>

            </form>

        </div>

    );

};

export default CreateFollowUp;