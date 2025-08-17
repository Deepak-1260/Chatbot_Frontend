import React, { useEffect, useRef } from "react";

const ChatWindow = ({ chatHistory }) => {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  return (
    <div
      className="border rounded p-3 mb-3 d-flex flex-column"
      style={{
        height: "500px",
        overflowY: "auto",
        overflowX: "hidden",
        backgroundColor: "#f8f9fa",
      }}
    >
      {chatHistory.map((msg, index) => (
        <div
          key={index}
          className={`d-flex ${
            msg.sender === "user" ? "justify-content-end" : "justify-content-start"
          }`}
          style={{ marginBottom: "6px" }} 
        >
          <div
            style={{
              maxWidth: "80%",
              padding: "8px 12px", 
              borderRadius: "12px",
              backgroundColor: msg.sender === "user" ? "#0d6efd" : "#198754",
              color: "white",
              wordWrap: "break-word",
              whiteSpace: "pre-wrap",
              lineHeight: "1.4",
            }}
          >
            {msg.text}
          </div>
        </div>
      ))}
      <div ref={bottomRef}></div>
    </div>
  );
};

export default ChatWindow;


