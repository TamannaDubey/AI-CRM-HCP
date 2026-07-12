import { useState } from "react";
import api from "../api/api";

const AIChat = () => {

    const [message, setMessage] = useState("");
    const [chat, setChat] = useState([]);

    const sendMessage = async () => {

        if (!message.trim()) return;

        try {

            const res = await api.post(
                `/agent/chat?message=${encodeURIComponent(message)}`
            );

            console.log(res.data);

            // Save all messages returned by LangGraph
            setChat(res.data.messages);

            // Clear input
            setMessage("");

        } catch (err) {

            console.log(err);

        }

    };

    return (

        <div style={{ padding: "30px" }}>

            <h1>AI Assistant</h1>

            <textarea
                rows="4"
                style={{ width: "100%" }}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask AI..."
            />

            <br /><br />

            <button onClick={sendMessage}>
                Send
            </button>

            <hr />

            {chat.map((msg, index) => (

                <div
                    key={index}
                    style={{
                        marginBottom: "20px",
                        padding: "10px",
                        border: "1px solid #ddd",
                        borderRadius: "8px"
                    }}
                >

                    <b>
                        {msg.type === "human" ? "You" : "AI"}
                    </b>

                    <p>{msg.content}</p>

                </div>

            ))}

        </div>

    );

};

export default AIChat;