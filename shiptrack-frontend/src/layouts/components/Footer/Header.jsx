import { Link } from "react-router-dom";
import styles from "./Header.module.css";
import { Package, Facebook } from "lucide-react";

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Brand */}
        <Link to="/" className={styles.brand}>
          <div className={styles.logoIcon}>
            <Package size={20} strokeWidth={2.5} />
          </div>
          <div>
            <div className={styles.brandName}>VN-CN Logistics</div>
            {/* <div className={styles.brandSlogan}>Vận chuyển Trung - Việt</div> */}
          </div>
        </Link>

        {/* Actions */}
        <div className={styles.actions}>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
          >
            <Facebook size={24} />
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;
