import { useEffect, useState } from "react";
import api from "../api/api";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    PieChart,
    Pie,
    Cell,
} from "recharts";

const Reports = () => {

    const [doctorData, setDoctorData] = useState([]);

    const [statusData, setStatusData] = useState([]);

    useEffect(() => {

        loadReports();

    }, []);

    const loadReports = async () => {

        const interactionRes = await api.get("/interaction/");

        const followupRes = await api.get("/followup/");

        // Doctor Wise Count
        const doctorMap = {};

        interactionRes.data.forEach((item) => {

            doctorMap[item.hcp_name] =
                (doctorMap[item.hcp_name] || 0) + 1;

        });

        const doctorArray = Object.keys(doctorMap).map((key) => ({

            name: key,

            interactions: doctorMap[key],

        }));

        setDoctorData(doctorArray);

        // FollowUp Status

        let pending = 0;

        let completed = 0;

        followupRes.data.forEach((item) => {

            if (item.status === "Pending") pending++;

            if (item.status === "Completed") completed++;

        });

        setStatusData([
            {
                name: "Pending",
                value: pending,
            },
            {
                name: "Completed",
                value: completed,
            },
        ]);
    };

    const COLORS = ["#FF9800", "#4CAF50"];

    return (

        <div style={{ display: "flex" }}>

            <Sidebar />

            <div style={{ flex: 1 }}>

                <Navbar />

                <div style={{ padding: 30 }}>

                    <h1>Reports Dashboard</h1>

                    <h2>Doctor Wise Interactions</h2>

                    <BarChart
                        width={700}
                        height={300}
                        data={doctorData}
                    >

                        <XAxis dataKey="name" />

                        <YAxis />

                        <Tooltip />

                        <Bar
                            dataKey="interactions"
                            fill="#1976d2"
                        />

                    </BarChart>

                    <br />

                    <h2>Follow Up Status</h2>

                    <PieChart
                        width={400}
                        height={300}
                    >

                        <Pie
                            data={statusData}
                            dataKey="value"
                            outerRadius={100}
                        >

                            {

                                statusData.map((entry, index) => (

                                    <Cell
                                        key={index}
                                        fill={COLORS[index]}
                                    />

                                ))

                            }

                        </Pie>

                        <Tooltip />

                    </PieChart>

                </div>

            </div>

        </div>

    );

};

export default Reports;