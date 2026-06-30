import { createContext, useRef, useState } from "react";

export const RecognitionContext = createContext(null);

export const RecognitionProvider = ({ children }) => {
  const [message, setMessage] = useState("");
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);

  const startRecognition = (event) => {
    const speechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!speechRecognition) {
      alert("Speech Recognition is not supported in this browser.");
      return;
    }

    const recognition = new speechRecognition();

    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-IND";

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((result) => result[0].transcript)
        .join("");

      setMessage(transcript);
    };

    recognition.onerror = (event) => {
      console.log("Error:", event.error);
    };

    recognitionRef.current = recognition;

    recognition.start();
    setIsListening(true);
  };

  const stopRecognition = () => {
    recognitionRef.current?.stop();
    setIsListening(false);
  };

  return (
    <RecognitionContext.Provider
      value={{
        message,
        setMessage,
        startRecognition,
        stopRecognition,
        isListening,
      }}
    >
      {children}
    </RecognitionContext.Provider>
  );
};
