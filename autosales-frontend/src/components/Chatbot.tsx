import React, { useState } from "react";
import axios from "axios";

interface Message {
    sender: "user" | "bot";
    text: string;
}

export const Chatbot: React.FC = () => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [isOpen, setIsOpen] = useState(false);

    const sendMessage = async () => {
        if (!input.trim()) return;

        const newMessages = [...messages, { sender: "user", text: input }];
        setMessages(newMessages);
        setInput("");

        try {
            const response = await axios.post(
                "/api/chatbot",
                { message: input }, // <-- objeto JSON
                {
                    headers: { "Content-Type": "application/json" }, // <-- JSON
                }
            );

            setMessages((prev) => [
                ...prev,
                { sender: "bot", text: response.data },
            ]);
        } catch (error) {
            console.error(error);
            setMessages((prev) => [
                ...prev,
                { sender: "bot", text: "Error: no se pudo conectar al chatbot." },
            ]);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") sendMessage();
    };

    return (
        <div style={{ position: "fixed", bottom: 20, right: 20, zIndex: 1000 }}>
            {/* Botón para abrir/cerrar */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    style={{
                        padding: 12,
                        borderRadius: "50%",
                        backgroundColor: "#3b82f6",
                        color: "white",
                        boxShadow: "0 0 10px rgba(0,0,0,0.2)",
                        border: "none",
                        cursor: "pointer",
                    }}
                >
                    💬
                </button>
            )}

            {isOpen && (
                <div
                    style={{
                        width: 350,
                        height: 400,
                        backgroundColor: "white",
                        borderRadius: 10,
                        boxShadow: "0 0 15px rgba(0,0,0,0.3)",
                        display: "flex",
                        flexDirection: "column",
                    }}
                >
                    {/* Header */}
                    <div
                        style={{
                            padding: 10,
                            borderBottom: "1px solid #ddd",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            backgroundColor: "#3b82f6",
                            color: "white",
                            borderTopLeftRadius: 10,
                            borderTopRightRadius: 10,
                        }}
                    >
                        <span>Chatbot ERP</span>
                        <button
                            onClick={() => setIsOpen(false)}
                            style={{
                                background: "none",
                                border: "none",
                                color: "white",
                                fontSize: 18,
                                cursor: "pointer",
                            }}
                        >
                            ✖
                        </button>
                    </div>

                    {/* Messages */}
                    <div
                        style={{
                            flex: 1,
                            padding: 10,
                            overflowY: "auto",
                        }}
                    >
                        {messages.map((msg, idx) => (
                            <div
                                key={idx}
                                style={{
                                    textAlign: msg.sender === "user" ? "right" : "left",
                                    marginBottom: 8,
                                }}
                            >
                <span
                    style={{
                        display: "inline-block",
                        padding: "6px 10px",
                        borderRadius: 12,
                        backgroundColor:
                            msg.sender === "user" ? "#3b82f6" : "#f3f4f6",
                        color: msg.sender === "user" ? "white" : "black",
                    }}
                >
                  {msg.text}
                </span>
                            </div>
                        ))}
                    </div>

                    {/* Input */}
                    <div style={{ display: "flex", padding: 8, borderTop: "1px solid #ddd" }}>
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Escribe un mensaje..."
                            style={{ flex: 1, padding: 6, borderRadius: 6, border: "1px solid #ccc" }}
                        />
                        <button
                            onClick={sendMessage}
                            style={{
                                marginLeft: 6,
                                padding: "6px 12px",
                                borderRadius: 6,
                                border: "none",
                                backgroundColor: "#3b82f6",
                                color: "white",
                                cursor: "pointer",
                            }}
                        >
                            Enviar
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
