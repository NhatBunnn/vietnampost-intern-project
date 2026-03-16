import {
  ArrowLeft,
  Package,
  MapPin,
  Scale,
  DollarSign,
  Calendar,
  User,
  Phone,
  Mail,
  ExternalLink,
} from "lucide-react";
import useShipmentDetailPage from "./useShipmentDetailPage";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";

function ShipmentDetailPage() {
  // hooks
  const { loading, getByTrackingCode, shipment } = useShipmentDetailPage();
  const { trackingCode } = useParams();
  const navigate = useNavigate();

  // side effect
  useEffect(() => {
    if (trackingCode) {
      getByTrackingCode(trackingCode);
    }
  }, [trackingCode]);

  if (loading) {
    return <div className="container py-4">Đang tải dữ liệu...</div>;
  }

  return (
    <div className="container py-4">
      {/* header */}
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div className="d-flex align-items-center gap-3">
          <button
            className="btn btn-outline-secondary"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft size={18} />
          </button>

          <div>
            <h4 className="mb-1">{shipment?.trackingCode}</h4>
            <span className="badge bg-warning text-dark">
              {shipment?.status}
            </span>
          </div>
        </div>

        <div className="d-flex gap-2">
          <button className="btn btn-outline-primary">
            Cập nhật trạng thái
          </button>

          <button
            className="btn btn-primary"
            onClick={() => navigate(`/admin/shipments/${trackingCode}/edit`)}
          >
            Chỉnh sửa
          </button>
        </div>
      </div>

      <div className="row g-4">
        {/* left */}
        <div className="col-lg-8">
          {/* shipment info */}
          <div className="card mb-4">
            <div className="card-header fw-semibold d-flex align-items-center gap-2">
              <Package size={18} />
              Thông tin đơn hàng
            </div>

            <div className="card-body">
              <div className="row">
                <div className="col-md-6 mb-3">
                  <div className="d-flex gap-2">
                    <MapPin size={16} className="text-muted mt-1" />
                    <div>
                      <div className="text-muted small">Điểm gửi</div>
                      <div>{shipment?.fromLocation}</div>
                    </div>
                  </div>
                </div>

                <div className="col-md-6 mb-3">
                  <div className="d-flex gap-2">
                    <MapPin size={16} className="text-muted mt-1" />
                    <div>
                      <div className="text-muted small">Điểm nhận</div>
                      <div>{shipment?.toLocation}</div>
                    </div>
                  </div>
                </div>

                <div className="col-md-6 mb-3">
                  <div className="d-flex gap-2">
                    <Scale size={16} className="text-muted mt-1" />
                    <div>
                      <div className="text-muted small">Khối lượng</div>
                      <div>{shipment?.weight} kg</div>
                    </div>
                  </div>
                </div>

                <div className="col-md-6 mb-3">
                  <div className="d-flex gap-2">
                    <DollarSign size={16} className="text-muted mt-1" />
                    <div>
                      <div className="text-muted small">Phí vận chuyển</div>
                      <div>
                        {shipment?.totalPrice?.toLocaleString("vi-VN")} ₫
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="d-flex gap-2">
                    <Calendar size={16} className="text-muted mt-1" />
                    <div>
                      <div className="text-muted small">Dự kiến giao</div>
                      <div>
                        {shipment?.estimatedDelivery &&
                          new Date(
                            shipment.estimatedDelivery,
                          ).toLocaleDateString("vi-VN")}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* product info */}
          <div className="card mb-4">
            <div className="card-header fw-semibold">Thông tin sản phẩm</div>

            <div className="card-body">
              <p className="mb-1 text-muted">Nền tảng</p>
              <p>{shipment?.platform}</p>

              <p className="mb-1 text-muted">Link sản phẩm</p>
              <a
                href={shipment?.productLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-decoration-none"
              >
                <ExternalLink size={16} className="me-1" />
                Xem sản phẩm
              </a>

              <hr />

              <p className="mb-1 text-muted">Ghi chú</p>
              <p>{shipment?.note || "Không có ghi chú"}</p>
            </div>
          </div>

          {/* timeline */}
          <div className="card">
            <div className="card-header fw-semibold">Lịch sử vận chuyển</div>

            <div className="card-body">
              <ul className="list-group">
                <li className="list-group-item">
                  23/01/2026 - Đơn hàng được tạo
                </li>
                <li className="list-group-item">
                  Trạng thái hiện tại: {shipment?.status}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* right */}
        <div className="col-lg-4">
          <div className="card">
            <div className="card-header fw-semibold d-flex align-items-center gap-2">
              <User size={18} />
              Thông tin khách hàng
            </div>

            <div className="card-body">
              <h6 className="mb-3">{shipment?.customer?.fullName}</h6>

              <div className="d-flex gap-2 mb-2">
                <Phone size={16} className="text-muted" />
                <span>{shipment?.customer?.phone}</span>
              </div>

              <div className="d-flex gap-2 mb-2">
                <Mail size={16} className="text-muted" />
                <span>{shipment?.customer?.email}</span>
              </div>

              <div className="d-flex gap-2">
                <MapPin size={16} className="text-muted mt-1" />
                <span>{shipment?.customer?.address}</span>
              </div>

              <button className="btn btn-outline-primary w-100 mt-3">
                Xem hồ sơ khách hàng
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShipmentDetailPage;
