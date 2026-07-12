import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";

const FollowUps = () => {

    const [followups, setFollowups] = useState([]);

    useEffect(() => {
        fetchFollowUps();
    }, []);

    const fetchFollowUps = async () => {
        try {

            const res = await api.get("/followup/");

            setFollowups(res.data);

        } catch (err) {

            console.log(err);

        }
    };

    const deleteFollowUp = async (id) => {

        if (!window.confirm("Delete Follow Up?")) return;

        try {

            await api.delete(`/followup/${id}`);

            alert("Deleted Successfully");

            fetchFollowUps();

        } catch (err) {

            console.log(err);

        }

    };

    return (

        <div style={{ padding: "20px" }}>

            <h1>Follow Ups</h1>

            <Link to="/create-followup">

                <button>Add Follow Up</button>

            </Link>

            <br /><br />

            <table border="1" cellPadding="10">

                <thead>

                    <tr>

                        <th>Doctor</th>

                        <th>Date</th>

                        <th>Purpose</th>

                        <th>Status</th>

                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {followups.map((item) => (

                        <tr key={item.id}>

                            <td>{item.hcp_name}</td>

                            <td>{item.followup_date}</td>

                            <td>{item.purpose}</td>

                            <td>{item.status}</td>

                            <td>

                                <Link to={`/edit-followup/${item.id}`}>

                                    <button>Edit</button>

                                </Link>

                                <button
                                    onClick={() => deleteFollowUp(item.id)}
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

};

export default FollowUps;