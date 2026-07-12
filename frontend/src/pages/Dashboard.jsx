import { useEffect, useState } from "react";
import api from "../api/api";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import DashboardCards from "../components/DashboardCards";
import AIInsights from "../components/AIInsights";
import DashboardChart from "../components/DashboardChart";

const Dashboard = () => {

    const [stats, setStats] = useState({
        total_hcps: 0,
        total_interactions: 0,
        pending_followups: 0,
        completed_followups: 0,
    });
    const [chartData, setChartData] = useState([]);
    const [recentInteractions, setRecentInteractions] = useState([]);

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {

    try {

        // Dashboard Statistics
        const reportRes = await api.get("/report/dashboard");
        setStats(reportRes.data);

        // Recent Interactions
        const interactionRes = await api.get("/interaction/");

        const interactions = interactionRes.data;

        setRecentInteractions(
            interactions.slice(-5).reverse()
        );

        const doctorMap = {};

        interactions.forEach((item) => {
            const name = item.hcp_name || "Unknown";

            if (doctorMap[name]) {
                doctorMap[name]++;
            } else {
                doctorMap[name] = 1;
            }
        });

        const chart = Object.keys(doctorMap).map((name) => ({
            name,
            count: doctorMap[name],
        }));

        setChartData(chart);

    } catch (err) {

        console.log(err);

    }

};

    return (

        <div style={{ display: "flex" }}>

            <Sidebar />

            <div style={{ flex: 1 }}>

                <Navbar />

                <div style={{ padding: "30px" }}>

                    <h1>Dashboard</h1>

                    <DashboardCards
                        totalHCP={stats.total_hcps}
                        totalInteractions={stats.total_interactions}
                        pending={stats.pending_followups}
                        completed={stats.completed_followups}
                    />

                    <br />

                    <h2>Recent Interactions</h2>
                    
                    <table
                        border="1"
                        cellPadding="10"
                        style={{
                            width: "100%",
                            borderCollapse: "collapse",
                        }}
                    >

                        <thead>

                            <tr>

                                <th>Doctor</th>

                                <th>Interaction Type</th>

                                <th>Date</th>

                                <th>Sentiment</th>

                            </tr>

                        </thead>
                        
                        <tbody>

                            {recentInteractions.map((item) => (

                                <tr key={item.id}>

                                    <td>{item.hcp_name}</td>

                                    <td>{item.interaction_type}</td>

                                    <td>{item.interaction_date}</td>

                                    <td>{item.sentiment}</td>

                                </tr>

                            ))}

                        </tbody>

                    </table>
                             <AIInsights />
                             <br />

<DashboardChart data={chartData} />
                </div>

            </div>

        </div>

    );

};

export default Dashboard;