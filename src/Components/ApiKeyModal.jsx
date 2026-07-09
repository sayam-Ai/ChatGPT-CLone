import { useState } from "react";
import styles from "./ApiKeyModal.module.css";

export default function ApiKeyModal({ onSave }) {
  const [key, setKey] = useState("");

  const handleSave = () => {
    if (!key.trim()) {
      alert("Please enter your Gemini API Key");
      return;
    }

    localStorage.setItem("gemini_api_key", key);

    onSave(key);
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2>Enter Your Gemini API Key</h2>

        <p>
          Your API key stays in your browser and is never sent anywhere except
          Google's Gemini API.
        </p>

        <input
          type="password"
          placeholder="AIzaSy..."
          value={key}
          onChange={(e) => setKey(e.target.value)}
        />

        <button onClick={handleSave}>Continue</button>
        <a
          href="https://aistudio.google.com/apikey"
          target="_blank"
          rel="noopener noreferrer"
        >
          Get Free Gemini API Key
        </a>
      </div>
    </div>
  );
}
