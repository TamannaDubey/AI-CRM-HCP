import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/api";

const EditFollowUp = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const [hcps, setHcps] = useState([]);

    const [form, setForm] = useState({
        hcp_id: "",
        followup_date: "",
        purpose: "",
        status: ""
    });

    useEffect(() => {
        fetchHCPs();
        fetchFollowUp();
    }, []);

    const fetchHCPs = async () => {
        try {

            const res = await api.get("/hcp/");

            setHcps(res.data);

        } catch (err) {

            console.log(err);

        }
    };

    const fetchFollowUp = async () => {

        try {

            const res = await api.get(`/followup/${id}`);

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

            await api.put(`/followup/${id}`, form);

            alert("Follow Up Updated Successfully");

            navigate("/followups");

        } catch (err) {

            console.log(err);

            alert("Update Failed");

        }

    };

    return (

        <div style={{ padding: "20px" }}>

            <h1>Edit Follow Up</h1>

            <form onSubmit={handleSubmit}>

                <select
                    name="hcp_id"
                    value={form.hcp_id}
                    onChange={handleChange}
                >

                    <option value="">Select Doctor</option>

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
                    type="date"
                    name="followup_date"
                    value={form.followup_date}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="text"
                    name="purpose"
                    placeholder="Purpose"
                    value={form.purpose}
                    onChange={handleChange}
                />

                <br /><br />

                <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                >

                    <option value="">Select Status</option>
                    <option value="Pending">Pending</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>

                </select>

                <br /><br />

                <button type="submit">

                    Update Follow Up

                </button>

            </form>

        </div>

    );

};

export default EditFollowUp;