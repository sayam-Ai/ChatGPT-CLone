import styles from "./MainContent.module.css";
import InputContainer from "./InputContainer";
import MessageList from "./MessageList";

const MainContent = () => {
  return (
    <>
      <div className={styles.mainContainer}>
        {/* <h2 className={styles.title}>What can I help with?</h2> */}
        <MessageList />
        <InputContainer />
      </div>
    </>
  );
};

export default MainContent;
