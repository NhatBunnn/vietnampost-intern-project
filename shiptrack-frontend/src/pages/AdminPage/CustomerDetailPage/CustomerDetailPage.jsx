import { ArrowLeft, User, Phone, Mail, MapPin, Edit, Eye } from "lucide-react";

function CustomerDetailPage() {
  return (
    <div className="container py-4">
      {/* header */}
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div className="d-flex align-items-center gap-3">
          <button className="btn btn-outline-secondary">
            <ArrowLeft size={18} />
          </button>
          <div>
            <h4 className="mb-1">Bún bò huế</h4>
            <div className="text-muted small">Khách hàng từ: 23/01/2026</div>
          </div>
        </div>

        <button className="btn btn-outline-primary">
          <Edit size={16} className="me-1" />
          Chỉnh sửa
        </button>
      </div>

      <div className="row g-4">
        {/* customer info */}
        <div className="col-lg-4">
          <div className="card">
            <div className="card-header fw-semibold d-flex align-items-center gap-2">
              <User size={18} />
              Thông tin khách hàng
            </div>

            <div className="card-body">
              <div className="text-center mb-4">
                <div
                  className="rounded-circle bg-secondary-subtle d-inline-flex align-items-center justify-content-center"
                  style={{ width: 80, height: 80 }}
                >
                  <span className="fs-3 fw-bold text-secondary">B</span>
                </div>
              </div>

              <div className="d-flex gap-2 mb-2">
                <User size={16} className="text-muted" />
                <strong>Bún bò huế</strong>
              </div>

              <div className="d-flex gap-2 mb-2">
                <Phone size={16} className="text-muted" />
                <span>0946234893</span>
              </div>

              <div className="d-flex gap-2 mb-2">
                <Mail size={16} className="text-muted" />
                <span>bunbohue@gmail.com</span>
              </div>

              <div className="d-flex gap-2">
                <MapPin size={16} className="text-muted mt-1" />
                <span>Hà Nội</span>
              </div>
            </div>
          </div>
        </div>

        {/* shipments */}
        <div className="col-lg-8">
          <div className="card">
            <div className="card-header fw-semibold">
              Đơn hàng của khách (2)
            </div>

            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Mã vận đơn</th>
                      <th className="d-none d-md-table-cell">Tuyến</th>
                      <th className="d-none d-lg-table-cell">Phí VC</th>
                      <th>Trạng thái</th>
                      <th className="d-none d-md-table-cell">Ngày tạo</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="fw-semibold">TRK-001</td>
                      <td className="d-none d-md-table-cell">
                        Hà Nội → TP.HCM
                      </td>
                      <td className="d-none d-lg-table-cell">350.000 ₫</td>
                      <td>
                        <span className="badge bg-warning text-dark">
                          Pending
                        </span>
                      </td>
                      <td className="d-none d-md-table-cell text-muted">
                        23/01/2026
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline-secondary">
                          <Eye size={16} />
                        </button>
                      </td>
                    </tr>

                    <tr>
                      <td className="fw-semibold">TRK-002</td>
                      <td className="d-none d-md-table-cell">
                        Hà Nội → Đà Nẵng
                      </td>
                      <td className="d-none d-lg-table-cell">220.000 ₫</td>
                      <td>
                        <span className="badge bg-success">Delivered</span>
                      </td>
                      <td className="d-none d-md-table-cell text-muted">
                        20/01/2026
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline-secondary">
                          <Eye size={16} />
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* empty state example */}
              {/* 
              <div className="text-center py-5 text-muted">
                Khách hàng chưa có đơn hàng nào
              </div> 
              */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CustomerDetailPage;
