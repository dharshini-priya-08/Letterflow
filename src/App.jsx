
import React, { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
    const [open, setOpen] = useState(false);
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState([]);
    const [typing, setTyping] = useState(false);

    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth"
        });
    }, [messages]);

    async function sendMessage() {
        if (!input.trim() || typing) return;

        const text = input.trim();

        setInput("");
        setTyping(true);

        // Add an empty message
        setMessages(prev => [...prev, ""]);

        // Print the entered text letter by letter
        for (let i = 1; i <= text.length; i++) {
            await new Promise(resolve => setTimeout(resolve, 40));

            setMessages(prev => {
                const updated = [...prev];
                updated[updated.length - 1] = text.slice(0, i);
                return updated;
            });
        }

        setTyping(false);
    }

    function clearMessages() {
        if (!typing) {
            setMessages([]);
        }
    }

    return (
        <div className="page">

            {open && (
                <div className="chat-window">

                    <div className="header">
                        <h3>LetterFlow</h3>

                        <button
                            className="clear-button"
                            onClick={clearMessages}
                            disabled={typing}
                        >
                            Clear
                        </button>
                    </div>

                    <div className="messages">

                        {messages.length === 0 && (
                            <div className="welcome">
                                <h2>Welcome!</h2>
                                <p>Type something to print your words.</p>
                            </div>
                        )}

                        {messages.map((message, index) => (
                            <div className="message" key={index}>
                                {message}
                            </div>
                        ))}

                        <div ref={messagesEndRef}></div>
                    </div>

                    <div className="input-area">

                        <input
                            type="text"
                            placeholder="Type something..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    sendMessage();
                                }
                            }}
                        />

                        <button
                            onClick={sendMessage}
                            disabled={typing || !input.trim()}
                        >
                            Send
                        </button>

                    </div>

                </div>
            )}

            <button
                className="chat-button"
                onClick={() => setOpen(!open)}
            >
                {open ? "✕" : "💬"}
            </button>

        </div>
    );
}

export default App;
