import styles from "./InputContainer.module.css";
import { IoAdd } from "react-icons/io5";
import { IoMic } from "react-icons/io5";
import { FaArrowUp } from "react-icons/fa6";
import { useContext, useState } from "react";
import { RecognitionContext } from "../store/RecognitionProvider";
import { ChatMessagesContext } from "../store/ChatMessagesProvider";

const InputContainer = () => {
  const [inputValue, setInputValue] = useState("");
  const {
    message,
    setMessage,
    startRecognition,
    stopRecognition,
    isListening,
  } = useContext(RecognitionContext);

  const { sendMessage } = useContext(ChatMessagesContext);

  const handleSendMessage = () => {
    sendMessage(inputValue, message);
    setInputValue("");
    setMessage("");
  };

  return (
    <div className={styles.inputContainer}>
      <button className={styles.addIcon}>
        <IoAdd className={styles.icon} />
      </button>
      <input
        type="text"
        placeholder="Ask anything..."
        value={inputValue || message}
        onChange={(e) =>
          setMessage(e.target.value) || setInputValue(e.target.value)
        }
        className={styles.input}
      />
      <button
        className={styles.micButton}
        onClick={isListening ? stopRecognition : startRecognition}
      >
        <IoMic className={styles.icon} />
      </button>
      <button onClick={handleSendMessage} className={styles.sendButton}>
        <FaArrowUp className={styles.icon} />
      </button>
    </div>
  );
};

export default InputContainer;
