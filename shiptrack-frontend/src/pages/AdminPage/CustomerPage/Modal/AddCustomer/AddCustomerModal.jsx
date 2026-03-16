import { useState } from "react";
import { X } from "lucide-react";
import { bindClass } from "@utils/classnames";
import styles from "./AddCustomerModal.module.css";
import useAddCustomerModal from "./useAddCustomerModal";

const c = bindClass(styles);

function AddCustomerModal({ isOpen, onClose, onSuccess }) {
  const { newCustomer, setNewCustomer, createCustomer } =
    useAddCustomerModal(onSuccess);

  if (!isOpen) return null;

  return (
    <div className={c("modalOverlay")} onClick={onClose}>
      <div className={c("modal")} onClick={(e) => e.stopPropagation()}>
        <div className={c("modalHeader")}>
          <h3>Thêm khách hàng mới</h3>
          <button className={c("closeBtn")} onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form className={c("form")} onSubmit={createCustomer}>
          <div className={c("formGroup")}>
            <label>Họ tên</label>
            <input
              type="text"
              placeholder="Nhập họ tên khách hàng"
              required
              value={newCustomer.fullName}
              onChange={(e) =>
                setNewCustomer({ ...newCustomer, fullName: e.target.value })
              }
            />
          </div>

          <div className={c("formGroup")}>
            <label>Số điện thoại</label>
            <input
              type="tel"
              placeholder="Nhập số điện thoại"
              required
              value={newCustomer.phone}
              onChange={(e) =>
                setNewCustomer({ ...newCustomer, phone: e.target.value })
              }
            />
          </div>

          <div className={c("formGroup")}>
            <label>Email</label>
            <input
              type="email"
              placeholder="Nhập địa chỉ email"
              required
              value={newCustomer.email}
              onChange={(e) =>
                setNewCustomer({ ...newCustomer, email: e.target.value })
              }
            />
          </div>

          <div className={c("formGroup")}>
            <label>Địa chỉ</label>
            <textarea
              placeholder="Nhập địa chỉ chi tiết"
              rows="3"
              required
              value={newCustomer.address}
              onChange={(e) =>
                setNewCustomer({ ...newCustomer, address: e.target.value })
              }
            ></textarea>
          </div>

          <div className={c("modalActions")}>
            <button type="button" className="btn btn-light" onClick={onClose}>
              Hủy
            </button>
            <button type="submit" className="btn btn-primary">
              Thêm khách hàng
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddCustomerModal;
