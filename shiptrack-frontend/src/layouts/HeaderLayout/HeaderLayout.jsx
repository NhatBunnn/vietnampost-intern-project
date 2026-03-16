import Header from "@layouts/components/Footer/Header";
import styles from "./HeaderLayout.module.css";
import classNames from "classnames/bind";

const c = classNames.bind(styles);

function HeaderLayout({ children }) {
  return (
    <div className={c("HeaderLayout")}>
      <Header />
      <div className={c("", "content")}>{children}</div>
    </div>
  );
}

export default HeaderLayout;
