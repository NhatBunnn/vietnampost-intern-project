import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Search, Filter, Eye, Edit } from "lucide-react";

import { bindClass } from "@utils/classnames";
import styles from "./ShipmentPage.module.css";
import useShipmentPage from "./useShipmentPage";
import { useDebounce } from "@hooks/index";
import UpdateStatusModal from "./Modal/UpdateStatusModal";

const c = bindClass(styles);

const STATUS_LABEL = {
  PENDING: "Đang chờ",
  SHIPPED: "Đang vận chuyển",
  DELIVERED: "Đã giao",
  CANCELLED: "Đã hủy",
};

function ShipmentPage() {
  const { getShipments, shipments, loading, updateShipmentStatus } =
    useShipmentPage();

  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedShipment, setSelectedShipment] = useState(null);

  const debouncedKeyword = useDebounce(keyword, 500);

  useEffect(() => {
    getShipments({
      keyword: debouncedKeyword,
      status: statusFilter === "all" ? null : statusFilter,
    });
  }, [debouncedKeyword, statusFilter]);

  const handleOpenModal = (item) => {
    setSelectedShipment(item);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedShipment(null);
  };

  const handleOnUpdate = (data) => {
    updateShipmentStatus(selectedShipment.id, data.status, data.location);
    handleCloseModal();
  };

  return (
    <div className={c("page")}>
      {/* header */}
      <div className={c("header")}>
        <div>
          <h1 className={c("title")}>Quản lý đơn hàng</h1>
          <p className={c("subTitle")}>Danh sách tất cả đơn hàng vận chuyển</p>
        </div>

        <Link to="/admin/shipments/new" className={c("createBtn")}>
          <Plus size={16} />
          <span>Tạo đơn mới</span>
        </Link>
      </div>

      {/* filter */}
      <div className={c("filterBox")}>
        <div className={c("searchBox")}>
          <Search size={16} />
          <input
            type="text"
            placeholder="Tìm theo mã vận đơn hoặc khách hàng..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>

        <div className={c("statusFilter")}>
          <Filter size={16} />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">Tất cả trạng thái</option>
            <option value="PENDING">Đang chờ</option>
            <option value="SHIPPED">Đang vận chuyển</option>
            <option value="DELIVERED">Đã giao</option>
            <option value="CANCELLED">Đã hủy</option>
          </select>
        </div>
      </div>

      {/* table */}
      <div className={c("tableBox")}>
        <table>
          <thead>
            <tr>
              <th>Mã vận đơn</th>
              <th>Khách hàng</th>
              <th>Trạng thái</th>
              <th className={c("right")}>Thao tác</th>
            </tr>
          </thead>

          <tbody>
            {!loading && shipments.length === 0 && (
              <tr>
                <td colSpan={4} className={c("empty")}>
                  Chưa có đơn hàng
                </td>
              </tr>
            )}

            {shipments.map((item) => (
              <tr key={item.id}>
                <td>{item.trackingCode}</td>
                <td>{item?.customer?.fullName}</td>

                <td>
                  <span
                    className={c("statusBadge", item.status)}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenModal(item);
                    }}
                    title="Click để cập nhật trạng thái"
                  >
                    {STATUS_LABEL[item.status] || item.status}
                  </span>
                </td>

                <td className={c("actions")}>
                  <Link to={`/admin/shipments/${item.trackingCode}`}>
                    <Eye size={16} />
                  </Link>
                  <Link to={`/admin/shipments/${item.trackingCode}/edit`}>
                    <Edit size={16} />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <UpdateStatusModal
        key={selectedShipment?.id || "status-modal"}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onUpdate={handleOnUpdate}
        currentStatus={selectedShipment?.status}
        currentLocation={selectedShipment?.currentLocation}
      />
    </div>
  );
}

export default ShipmentPage;
