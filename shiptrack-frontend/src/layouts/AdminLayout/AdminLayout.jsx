import { bindClass } from "@utils/classnames";
import styles from "./AdminLayout.module.css";
import AdminSiderbar from "@layouts/components/AdminSiderbar/AdminSiderbar";

const c = bindClass(styles);

function AdminLayout({ children }) {
  return (
    <div className={c("AdminLayout")}>
      <AdminSiderbar />
      <main className={c("content")}>{children}</main>
    </div>
  );
}

export default AdminLayout;
