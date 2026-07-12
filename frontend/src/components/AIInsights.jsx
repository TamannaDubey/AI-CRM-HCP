import { useEffect, useState } from "react";
import api from "../api/api";

const AIInsights = () => {

    const [data, setData] = useState(null);

    useEffect(() => {

        load();

    }, []);

    const load = async () => {

        const res = await api.get("/insights/");

        setData(res.data);

    };

    if (!data) return <p>Loading AI Insights...</p>;

    return (

        <div
            style={{
                marginTop: 30,
                padding: 20,
                background: "#eef7ff",
                borderRadius: 10,
            }}
        >

            <h2>🤖 AI Insights</h2>

            <p>🏆 Top Doctor: {data.top_doctor}</p>

            <p>😊 Positive Interactions: {data.positive}</p>

            <p>😟 Negative Interactions: {data.negative}</p>

            <p>📅 Pending Follow-ups: {data.pending_followups}</p>

            <p>📊 Total Interactions: {data.total_interactions}</p>

        </div>

    );

};

export default AIInsights;