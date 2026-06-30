import { useContext } from "react";
import Message from "./Message";
import styles from "./MessageList.module.css";
import { ChatMessagesContext } from "../store/ChatMessagesProvider";
import TypingIndicator from "./TypingIndicator";
import ErrorMessage from "./ErrorMessage";

const MessageList = () => {
  const { message, isLoading, error } = useContext(ChatMessagesContext);

  return (
    <div className={styles.messageList}>
      {message.map((message) => (
        <Message key={message.id} message={message} />
      ))}
      {isLoading && <TypingIndicator></TypingIndicator>}
      <ErrorMessage error={error} />
    </div>
  );
};

export default MessageList;
