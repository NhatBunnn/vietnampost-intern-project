import { useEffect, useState } from "react";
import { Search, Plus, Edit, Key, UserCog, X } from "lucide-react";

import { bindClass } from "@utils/classnames";
import styles from "./UserPage.module.css";
import useUserPage from "./useUserPage";

const c = bindClass(styles);

function UserPage() {
  // Hook
  const { loading, createUser, users, getUsers } = useUserPage();

  //state
  const [searchTerm, setSearchTerm] = useState("");
  const [showCreate, setShowCreate] = useState(false);

  // side

  useEffect(() => {
    getUsers();
  }, []);

  const [newUser, setNewUser] = useState({
    username: "",
    fullName: "",
    email: "",
    role: "STAFF",
    password: "",
  });

  const handleCreateUser = () => {
    createUser(newUser);
    setShowCreate(false);
  };

  return (
    <div className={c("page")}>
      {/* header */}
      <div className={c("header")}>
        <div>
          <h1 className={c("title")}>Quản lý tài khoản</h1>
          <p className={c("subTitle")}>
            Quản lý tài khoản nhân viên trong hệ thống
          </p>
        </div>

        <button className={c("primaryBtn")} onClick={() => setShowCreate(true)}>
          <Plus size={16} />
          Thêm tài khoản
        </button>
      </div>

      {/* stats */}
      <div className={c("stats")}>
        <div className={c("statCard")}>
          <UserCog />
          <div>
            <strong>{users.length}</strong>
            <span>Tổng tài khoản</span>
          </div>
        </div>
      </div>

      {/* search */}
      <div className={c("searchBox")}>
        <Search size={16} />
        <input
          placeholder="Tìm theo tên, username hoặc email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* table */}
      <div className={c("tableBox")}>
        <table>
          <thead>
            <tr>
              <th>Username</th>
              <th>Họ tên</th>
              <th>Email</th>
              <th>Vai trò</th>
              <th className={c("right")}>Thao tác</th>
            </tr>
          </thead>

          <tbody>
            {users.length === 0 && (
              <tr>
                <td colSpan={5} className={c("empty")}>
                  Không có tài khoản
                </td>
              </tr>
            )}

            {users?.map((u) => (
              <tr key={u.id}>
                <td>{u.username}</td>
                <td>{u.fullName}</td>
                <td>{u.email}</td>
                <td>
                  <span className={c("role", u.role)}>
                    {u.role === "ADMIN" ? "Admin" : "Staff"}
                  </span>
                </td>
                <td className={c("actions")}>
                  <button>
                    <Edit size={16} />
                  </button>
                  <button>
                    <Key size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* modal create user */}
      {showCreate && (
        <div className={c("modalOverlay")}>
          <div className={c("modal")}>
            <div className={c("modalHeader")}>
              <h3>Tạo tài khoản mới</h3>
              <button onClick={() => setShowCreate(false)}>
                <X size={18} />
              </button>
            </div>

            <div className={c("form")}>
              <input
                placeholder="Username"
                value={newUser.username}
                onChange={(e) =>
                  setNewUser({ ...newUser, username: e.target.value })
                }
              />
              <input
                placeholder="Họ tên"
                value={newUser.fullName}
                onChange={(e) =>
                  setNewUser({ ...newUser, fullName: e.target.value })
                }
              />
              <input
                placeholder="Email"
                value={newUser.email}
                onChange={(e) =>
                  setNewUser({ ...newUser, email: e.target.value })
                }
              />
              <select
                value={newUser.role}
                onChange={(e) =>
                  setNewUser({ ...newUser, role: e.target.value })
                }
              >
                <option value="ADMIN">Admin</option>
                <option value="STAFF">Nhân viên</option>
              </select>
              <input
                type="password"
                placeholder="Mật khẩu"
                value={newUser.password}
                onChange={(e) =>
                  setNewUser({ ...newUser, password: e.target.value })
                }
              />

              <div className={c("modalActions")}>
                <button onClick={() => setShowCreate(false)}>Hủy</button>
                <button className={c("primaryBtn")} onClick={handleCreateUser}>
                  Tạo tài khoản
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserPage;
