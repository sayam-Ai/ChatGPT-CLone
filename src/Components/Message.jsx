import { useContext } from "react";
import { ChatMessagesContext } from "../store/ChatMessagesProvider";
import styles from "./Message.module.css";
import ReactMarkdown from "react-markdown";

const Message = ({ message }) => {
  const isUser = message.role === "user";
  return (
    <div
      className={`${styles.messageRow} ${
        isUser ? styles.user : styles.assistant
      }`}
    >
      <div className={styles.messageBubble}>
        {" "}
        {isUser ? (
          message.content
        ) : (
          <ReactMarkdown>{message.content}</ReactMarkdown>
        )}
      </div>
    </div>
  );
};

export default Message;
