import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Layout.module.css";
import { useQuery } from "@tanstack/react-query";
import { getProfile } from "../services/user";

function Layout({ children }) {
  const [show, setShow] = useState(false);
  const { data } = useQuery(["user"], getProfile);
  console.log(data);

  const showHandler = () => {
    setShow(!show);
  };

  const logoutHandler = () => {
    document.cookie = `accessToken=; max-age=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    document.cookie = `refreshToken=; max-age=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;

    window.location.href = "/";
  };

  return (
    <>
      <header className={styles.header}>
        <div>
          <Link to="/">
            <img src="divar.svg" className={styles.logo} />
          </Link>
          <span>
            <img src="location.svg" />
            <p>تهران</p>
          </span>
        </div>
        <div>
          <div className={styles.login} onClick={showHandler}>
            <img src="profile.svg" />
            <p className={styles.p}>دیوارمن</p>
            {show && (
              <div className={styles.box}>
                {data.data?.role === "ADMIN" ? (
                  <Link to="/admin">
                    <p className={styles.admin}>ادمین</p>
                  </Link>
                ) : null}
                <Link to="/auth">
                  <p className={styles.amlak}>افزودن اگهی</p>
                </Link>
                <p className={styles.delete} onClick={logoutHandler}>
                  خروج از حساب کاربری
                </p>
              </div>
            )}
          </div>
          <Link className={styles.button} to="/dashbord">
            ثبت اگهی
          </Link>
        </div>
      </header>
      <div className={styles.main}>{children}</div>
      <footer className={styles.footer}>
        <p>Welcome to Divar 🤍</p>
      </footer>
    </>
  );
}

export default Layout;
