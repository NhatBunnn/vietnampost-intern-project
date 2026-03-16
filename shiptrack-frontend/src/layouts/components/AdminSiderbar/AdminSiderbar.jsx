import { NavLink, useLocation } from "react-router-dom";
import { useState } from "react";
import {
  LayoutDashboard,
  Package,
  Users,
  UserCog,
  LogOut,
  Truck,
  Menu,
  X,
} from "lucide-react";

import { bindClass } from "@utils/classnames";
import styles from "./AdminSiderbar.module.css";
import { useUser } from "@context/UserProvider/UserProvider";
import useAdminSiderbar from "./useAdminSiderbar";

const c = bindClass(styles);

const navItems = [
  {
    to: "/admin",
    icon: LayoutDashboard,
    label: "Tổng quan",
    roles: ["ADMIN", "STAFF"],
  },
  {
    to: "/admin/shipments",
    icon: Package,
    label: "Đơn hàng",
    roles: ["ADMIN", "STAFF"],
  },
  {
    to: "/admin/customers",
    icon: Users,
    label: "Khách hàng",
    roles: ["ADMIN", "STAFF"],
  },
  {
    to: "/admin/users",
    icon: UserCog,
    label: "Quản lý tài khoản",
    roles: ["ADMIN"],
  },
];

function AdminSiderbar({ userRole = "ADMIN", userName = "Admin" }) {
  // User
  const { user } = useUser();
  const { loading, logout } = useAdminSiderbar();

  // State
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const menus = navItems.filter((i) => i.roles.includes(userRole));

  const isActive = (path) =>
    location.pathname === path ||
    (path !== "/admin" && location.pathname.startsWith(path));

  return (
    <>
      {/* mobile toggle */}
      <button
        className={c("mobileToggle", "btn", "btn-light", "d-lg-none")}
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* overlay */}
      {mobileOpen && (
        <div
          className={c("overlay", "d-lg-none")}
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* sidebar */}
      <aside
        className={c(
          "AdminSiderbar",
          collapsed && "collapsed",
          mobileOpen && "mobileOpen",
        )}
      >
        {/* logo */}
        <div className={c("logo")}>
          <div className={c("logoIcon")}>
            <Truck size={22} />
          </div>
          {!collapsed && (
            <div>
              <div className={c("logoTitle")}>VN-CN Logistics</div>
              <div className={c("logoSub")}>Hệ thống quản lý</div>
            </div>
          )}
        </div>

        {/* menu */}
        <nav className={c("menu")}>
          {menus.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive: navActive }) =>
                  c("menuItem", (navActive || isActive(item.to)) && "active")
                }
              >
                <Icon size={20} />
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>

        {/* user */}
        <div className={c("user")}>
          <div className={c("userInfo")}>
            <div className={c("avatar")}>
              {userName.charAt(0).toUpperCase()}
            </div>
            {!collapsed && (
              <div>
                <div className={c("userName")}>{user.fullName}</div>
                <div className={c("userRole")}>{user.role}</div>
              </div>
            )}
          </div>

          <NavLink to="/" className={c("logout")} onClick={logout}>
            <LogOut size={18} />
            {!collapsed && <span>Đăng xuất</span>}
          </NavLink>
        </div>

        {/* collapse button */}
        <button
          className={c("collapseBtn", "d-none", "d-lg-flex")}
          onClick={() => setCollapsed(!collapsed)}
        >
          <Menu size={16} />
        </button>
      </aside>
    </>
  );
}

export default AdminSiderbar;
