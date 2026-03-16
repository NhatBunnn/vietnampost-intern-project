import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Eye, Plus, Users } from "lucide-react";

import { bindClass } from "@utils/classnames";
import styles from "./CustomerPage.module.css";
import AddCustomerModal from "./Modal/AddCustomer/AddCustomerModal";
import useCustomerPage from "./useCustomerPage";
import { formatDateTime } from "@utils/date";

const c = bindClass(styles);

function CustomerPage() {
  // Hook
  const { customers, getCustomers, pagination } = useCustomerPage();

  // State
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);

  // Effect
  useEffect(() => {
    getCustomers();
  }, []);

  console.log(searchTerm);

  useEffect(() => {
    getCustomers({
      keyword: searchTerm,
    });
  }, [searchTerm]);

  return (
    <div className={c("CustomerPage")}>
      {/* header */}
      <div className={c("header")}>
        <div>
          <h1 className={c("title")}>Quản lý khách hàng</h1>
          <p className={c("subTitle")}>
            Danh sách tất cả khách hàng trong hệ thống
          </p>
        </div>

        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={16} className="me-2" />
          Thêm khách hàng
        </button>
      </div>

      {/* stats */}
      <div className="row g-3">
        <div className="col-12 col-md-4">
          <div className={c("statCard")}>
            <div className={c("statIcon")}>
              <Users size={20} />
            </div>
            <div>
              <div className={c("statValue")}>{pagination?.totalItems}</div>
              <div className={c("statLabel")}>Tổng khách hàng</div>
            </div>
          </div>
        </div>
      </div>

      {/* search */}
      <div className={c("card")}>
        <div className={c("searchBox")}>
          <Search size={16} />
          <input
            type="text"
            className="form-control"
            placeholder="Tìm theo tên, SĐT hoặc email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* table */}
      <div className={c("card")}>
        <div className={c("cardHeader")}>Danh sách khách hàng</div>

        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead>
              <tr>
                <th>Họ tên</th>
                <th>Số điện thoại</th>
                <th className="d-none d-md-table-cell">Email</th>
                <th className="d-none d-lg-table-cell">Địa chỉ</th>
                <th className="d-none d-md-table-cell">Số đơn</th>
                <th className="d-none d-md-table-cell">Ngày tạo</th>
                <th className="text-end">Thao tác</th>
              </tr>
            </thead>

            <tbody>
              {/* khách hàng  */}
              {customers.length > 0 ? (
                customers.map((customer) => (
                  <tr key={customer?.id}>
                    <td>
                      <div className={c("nameCell")}>
                        <div className={c("avatar")}>N</div>
                        <span>{customer?.fullName}</span>
                      </div>
                    </td>
                    <td>{customer?.phone}</td>
                    <td className="d-none d-md-table-cell">
                      {customer?.email}
                    </td>
                    <td className="d-none d-lg-table-cell">
                      {customer?.address}
                    </td>
                    <td className="d-none d-md-table-cell">
                      <span className={c("badge")}>n/a đơn</span>
                    </td>
                    <td className="d-none d-md-table-cell text-muted">
                      {formatDateTime(customer?.createdAt)}
                    </td>
                    <td className="text-end">
                      <Link
                        to="/admin/customers/1"
                        className="btn btn-outline-secondary btn-sm"
                      >
                        <Eye size={16} />
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="text-center">
                    Không có dữ liệu
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AddCustomerModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSuccess={() => {
          console.log("Customer added successfully:");
          setShowModal(false);
          getCustomers();
        }}
      />
    </div>
  );
}

export default CustomerPage;
