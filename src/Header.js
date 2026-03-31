import React from "react";
import styles from "./Header.module.css";
import logo from "./mainLogo.svg";

function Header() {
  return (
    <>
      <div className={styles.headerContainer}>
        <div className={styles.logo}>
          <img src={logo} alt="logo" />
        </div>

        <nav className={styles.nav} aria-label="main">
          <div className={`${styles.buttonContainer} ${styles.currentPage}`}>
            <span className={styles.button}>경매내역</span>
          </div>
          <div className={styles.buttonContainer}>
            <span className={styles.button}>중도매인</span>
          </div>
          <div className={styles.buttonContainer}>
            <span className={styles.button}>생산자</span>
          </div>
        </nav>
      </div>
    </>
  );
}

export default Header;