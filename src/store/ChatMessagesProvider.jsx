import { createContext, useState } from "react";
import { initialMessages } from "../data/messages";
import { getAIResponse } from "../services/aiService";

export const ChatMessagesContext = createContext(null);

export const ChatMessagesProvider = ({ children }) => {
  const [message, setMessage] = useState(initialMessages);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = async (text) => {
    setError(null);
    const trimText = text.trim();
    if (!trimText) return;

    const newUserMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimText,
      createdAt: new Date().toISOString(),
      status: "success",
      error: null,
    };
    console.log("got user message:", trimText);

    const updatedMessages = [...message, newUserMessage];

    setMessage(updatedMessages);

    setIsLoading(true);

    try {
      const apiKey = localStorage.getItem("gemini_api_key");

      const response = await getAIResponse(updatedMessages, apiKey);

      const newAssistantMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: response,
        createdAt: new Date().toISOString(),
        status: "success",
        error: null,
      };

      setMessage((prevMessage) => [...prevMessage, newAssistantMessage]);
      console.log(response);
    } catch (err) {
      setError(err);
    } finally {
      setIsLoading(false);
    }
  };

  const newChatMessage = () => {
    setMessage(" ");
  };

  return (
    <ChatMessagesContext.Provider
      value={{
        message,
        setMessage,
        sendMessage,
        isLoading,
        error,
        newChatMessage,
      }}
    >
      {children}
    </ChatMessagesContext.Provider>
  );
};
