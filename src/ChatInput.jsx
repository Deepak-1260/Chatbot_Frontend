import React, { useState, useEffect } from "react";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";
import Tesseract from "tesseract.js";
import { MdMic } from "react-icons/md";
import { MdCameraAlt } from "react-icons/md";
import { FaPaperPlane } from "react-icons/fa";

const ChatInput = ({ sendMessage }) => {
  const [message, setMessage] = useState("");
  const { transcript, listening, resetTranscript, browserSupportsSpeechRecognition } =
    useSpeechRecognition();
  const [loading, setLoading] = useState(false);

  
  useEffect(() => {
    if (listening) {
      setMessage(transcript);
    }
  }, [transcript, listening]);


  if (!browserSupportsSpeechRecognition) {
    return <div>Your browser does not support speech recognition.</div>;
  }

  const toggleListening = () => {
    if (!listening) {
      resetTranscript();
      SpeechRecognition.startListening({ continuous: true, language: "en-US" });
    } else {
      SpeechRecognition.stopListening();
    }
  };

  const handleSend = () => {
    if (message.trim() === "") return;
    sendMessage(message);
    setMessage("");
    resetTranscript();
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSend();
  };

 
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);

    try {
      const { data } = await Tesseract.recognize(file, "eng");
      setMessage(data.text); 
    } catch (err) {
      console.error("OCR Error:", err);
      alert("Could not extract text from image.");
    }

    setLoading(false);
  };

  return (
    <div className="d-flex align-items-center">
      <input
        type="text"
        className="form-control me-2"
        placeholder="Type, use mic, or upload image..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyPress={handleKeyPress}
      />

      
      <button
        className={`btn ${listening ? "btn-danger" : "btn-secondary"} me-2`}
        onClick={toggleListening}
      >
        < MdMic size={22}/>
      </button>

      
      <label className="btn btn-warning me-2">
         <MdCameraAlt size={22}/>
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          style={{ display: "none" }}
        />
      </label>

      
      {loading && <span className="me-2"> Extracting...</span>}

      
      <button className="btn btn-primary" onClick={handleSend}>
        <FaPaperPlane size={20}/>
      </button>
    </div>
  );
};

export default ChatInput;
