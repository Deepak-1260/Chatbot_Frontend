import React, { useState } from "react";
import ChatWindow from "./ChatWindow";
import ChatInput from "./ChatInput";

const App = () => {
  const [chatHistory, setChatHistory] = useState([]);

  const sendMessage = async (message) => {
    if (!message.trim()) return;
    setChatHistory((prev) => [...prev, { sender: "user", text: message }]);
    try {
      const response = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question: message }),
      });

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let aiResponse = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        aiResponse += decoder.decode(value, { stream: true });
        setChatHistory((prev) => {
          const newHistory = [...prev];
          if (newHistory[newHistory.length - 1]?.sender === "bot") {
            newHistory[newHistory.length - 1].text = aiResponse;
          } else {
            newHistory.push({ sender: "bot", text: aiResponse });
          }
          return newHistory;
        });
      }
    } catch (error) {
      console.error("Error:", error);
      setChatHistory((prev) => [
        ...prev,
        { sender: "bot", text: "Error connecting to backend." },
      ]);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Streaming Response Chatbot</h2>
      <ChatWindow chatHistory={chatHistory} />
      <ChatInput sendMessage={sendMessage} />
    </div>
  );
};

export default App;


