import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { bindClass } from "@utils/classnames";
import styles from "./UpdateStatusModal.module.css";

const c = bindClass(styles);

const STATUS_OPTIONS = [
  { value: "PENDING", label: "Đang chờ" },
  { value: "SHIPPED", label: "Đang vận chuyển" },
  { value: "DELIVERED", label: "Đã giao" },
  { value: "CANCELLED", label: "Đã hủy" },
];

function UpdateStatusModal({
  isOpen,
  onClose,
  onUpdate,
  currentStatus,
  currentLocation,
}) {
  const [status, setStatus] = useState("PENDING");
  const [location, setLocation] = useState("");

  useEffect(() => {
    if (isOpen) {
      setStatus(currentStatus || "PENDING");
      setLocation(currentLocation || "");
    }
  }, [isOpen, currentStatus, currentLocation]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate({ status, location });
  };

  return createPortal(
    <div className={c("modalOverlay")} onClick={onClose}>
      <div className={c("modal")} onClick={(e) => e.stopPropagation()}>
        <div className={c("modalHeader")}>
          <h3>Cập nhật trạng thái</h3>
          <button className={c("closeBtn")} onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form className={c("form")} onSubmit={handleSubmit}>
          <div className={c("formGroup")}>
            <label>Trạng thái</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              required
            >
              {STATUS_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className={c("formGroup")}>
            <label>Vị trí hiện tại</label>
            <input
              type="text"
              placeholder="Nhập vị trí hiện tại của đơn hàng"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
          </div>

          <div className={c("modalActions")}>
            <button type="button" className="btn btn-light" onClick={onClose}>
              Hủy
            </button>
            <button type="submit" className="btn btn-primary">
              Cập nhật
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body,
  );
}

export default UpdateStatusModal;
