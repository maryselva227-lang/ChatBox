import React, { useState } from "react";
import "../index.css"

function ChatBox() {
    const [message, setMessage] = useState("");
    const [chat, setChat] = useState([]);

    const sendMessage = () => {
        if (message.trim() !== "") {
            setChat([...chat, message]);
            setMessage("");
        }
    };

    return (
        <div className="chat-container">
            <div className="chat-header">Chat Box</div>

            <div className="chat-body">
                {chat.map((msg, index) => (
                    <div key={index} className="chat-message">
                        {msg}
                    </div>
                ))}
            </div>

            <div className="chat-footer">
                <input
                    type="text"
                    placeholder="Type a message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                />
                <button onClick={sendMessage}>Send</button>
            </div>
        </div>
    );
}

export default ChatBox;
