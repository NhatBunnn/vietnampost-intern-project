import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import useEditShipmentPage from "./useEditShipmentPage";
import { useParams } from "react-router-dom";

function EditShipmentPage() {
  // hooks
  const navigate = useNavigate();
  const { shipment, updateShipment, getByTrackingCode } = useEditShipmentPage();
  const { trackingCode } = useParams();
  //side

  useEffect(() => {
    getByTrackingCode(trackingCode);
  }, []);

  // handlers
  const handleShipmentChange = (e) => {
    const { name, value } = e.target;
    setShipment((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="container py-4">
      {/* header */}
      <div className="d-flex align-items-center gap-3 mb-4">
        <Link
          to="/admin/shipments"
          className="btn btn-outline-secondary btn-sm"
        >
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h4 className="mb-0">Tạo đơn hàng mới</h4>
          <small className="text-muted">Nhập thông tin vận đơn</small>
        </div>
      </div>

      <form onSubmit={(e) => createShipment(e)}>
        <div className="row g-4">
          {/* LEFT */}
          <div className="col-lg-6">
            <div className="card">
              <div className="card-header fw-semibold">Thông tin cơ bản</div>
              <div className="card-body">
                <div className="mb-3">
                  <label className="form-label">Mã vận đơn *</label>
                  <input
                    className="form-control"
                    name="trackingCode"
                    value={shipment.trackingCode}
                    onChange={handleShipmentChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Điểm gửi *</label>
                  <input
                    className="form-control"
                    name="fromLocation"
                    value={shipment.fromLocation}
                    onChange={handleShipmentChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Điểm nhận *</label>
                  <input
                    className="form-control"
                    name="toLocation"
                    value={shipment.toLocation}
                    onChange={handleShipmentChange}
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="col-lg-6">
            <div className="card">
              <div className="card-header fw-semibold">Chi tiết vận chuyển</div>
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-6">
                    <label className="form-label">Khối lượng (kg)</label>
                    <input
                      type="number"
                      step="0.1"
                      className="form-control"
                      name="weight"
                      value={shipment.weight}
                      onChange={handleShipmentChange}
                    />
                  </div>
                  <div className="col-6">
                    <label className="form-label">Phí vận chuyển</label>
                    <input
                      type="number"
                      className="form-control"
                      name="totalPrice"
                      value={shipment.totalPrice}
                      onChange={handleShipmentChange}
                    />
                  </div>
                </div>

                <div className="mt-3">
                  <label className="form-label">Ngày giao dự kiến</label>
                  <input
                    type="date"
                    className="form-control"
                    name="estimatedDelivery"
                    value={shipment.estimatedDelivery}
                    onChange={handleShipmentChange}
                  />
                </div>

                <div className="mt-3">
                  <label className="form-label">Nền tảng</label>
                  <select
                    className="form-select"
                    name="platform"
                    value={shipment.platform}
                    onChange={handleShipmentChange}
                  >
                    <option value="">-- chọn --</option>
                    <option value="Taobao">Taobao</option>
                    <option value="1688">1688</option>
                    <option value="Tmall">Tmall</option>
                    <option value="Pinduoduo">Pinduoduo</option>
                    <option value="Other">Khác</option>
                  </select>
                </div>

                <div className="mt-3">
                  <label className="form-label">Link sản phẩm</label>
                  <input
                    className="form-control"
                    name="productLink"
                    value={shipment.productLink}
                    onChange={handleShipmentChange}
                  />
                </div>

                <div className="mt-3">
                  <label className="form-label">Ghi chú</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    name="note"
                    value={shipment.note}
                    onChange={handleShipmentChange}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ACTIONS */}
        <div className="d-flex justify-content-end gap-2 mt-4">
          <Link to="/admin/shipments" className="btn btn-outline-secondary">
            Hủy
          </Link>
          <button className="btn btn-primary" type="submit">
            <Save size={16} className="me-2" />
            Tạo đơn hàng
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditShipmentPage;
