import { MdTipsAndUpdates } from "react-icons/md";
import { RiShare2Line } from "react-icons/ri";
import { GrPin } from "react-icons/gr";
import { RiDeleteBin6Line } from "react-icons/ri";
import styles from "./Header.module.css";

const Header = () => {
  return (
    <>
      <div className={styles.headerContainer}>
        <h3>
          ChatGPT <span className={styles.creatorName}> by Sayam</span>
        </h3>
        <div className={styles.actionItems}>
          <a className={styles.upgradeItem} href="#">
            <MdTipsAndUpdates /> Upgrade
          </a>
          <a className={styles.shareItem} href="#">
            <RiShare2Line /> Share
          </a>
          <a className={styles.pinItem} href="#">
            <GrPin /> Pin Chat
          </a>
          <a href="#" className={styles.deleteItem}>
            <RiDeleteBin6Line /> Delete
          </a>
        </div>
      </div>
    </>
  );
};

export default Header;
