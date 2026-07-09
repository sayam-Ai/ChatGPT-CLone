import { DiReact } from "react-icons/di";
import { BsLayoutSidebar } from "react-icons/bs";
import Styles from "./Sidebar.module.css";
import { PiNotePencilBold } from "react-icons/pi";
import { TbSearch } from "react-icons/tb";
import { useContext } from "react";
import { ChatMessagesContext } from "../store/ChatMessagesProvider";

const Sidebar = () => {
  const { newChatMessage } = useContext(ChatMessagesContext);
  const changeApiKey = () => {
    localStorage.removeItem("gemini_api_key");
    window.location.reload();
  };
  return (
    <>
      <div className={Styles.sidebarContainer}>
        <div className={Styles.topIcon}>
          <DiReact className={Styles.appIcon} />
          <BsLayoutSidebar className={Styles.closeIcon} />
        </div>

        <div className={Styles.sidebarMenu}>
          <ul>
            <li>
              <PiNotePencilBold
                className={Styles.menuIcon}
                onClick={newChatMessage}
              />{" "}
              New Chat
            </li>
            <li>
              <TbSearch className={Styles.menuIcon} /> Search
            </li>
            <li>Recents</li>
          </ul>
        </div>
        <button className={Styles.changeApiKeyBtn} onClick={changeApiKey}>
          Change API Key
        </button>
      </div>
    </>
  );
};

export default Sidebar;
