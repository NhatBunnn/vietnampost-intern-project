import { Link } from "react-router-dom";
import {
  Package,
  TrendingUp,
  CheckCircle,
  Clock,
  Plus,
  ArrowRight,
} from "lucide-react";

import { bindClass } from "@utils/classnames";
import styles from "./AdminOverviewPage.module.css";
import useAdminOverviewPage from "./useAdminOverviewPage";
import { useEffect } from "react";
import { formatDateTime } from "@utils/date";

const c = bindClass(styles);

function AdminOverviewPage() {
  // hook
  const {
    loading,
    stats,
    getDashboardData,
    recentShipments,
    getRecentShipments,
  } = useAdminOverviewPage();

  // side effect
  useEffect(() => {
    getDashboardData();
    getRecentShipments();
  }, []);

  return (
    <div className={c("AdminOverviewPage")}>
      {/* header */}
      <div className={c("header")}>
        <div>
          <h1 className={c("title")}>Tổng quan</h1>
          <p className={c("subTitle")}>Chào mừng bạn quay trở lại!</p>
        </div>

        <Link to="/admin/shipments/new" className="btn btn-primary">
          <Plus size={16} className="me-2" />
          Tạo đơn mới
        </Link>
      </div>

      {/* stats */}
      <div className="row g-3 mb-4">
        <StatItem
          title="Tổng đơn hàng"
          value={stats.totalOrders}
          icon={<Package />}
          variant="primary"
        />
        <StatItem
          title="Đang vận chuyển"
          value={stats.shippingOrders}
          icon={<TrendingUp />}
        />
        <StatItem
          title="Đã giao hàng"
          value={stats.deliveredOrders}
          icon={<CheckCircle />}
          variant="success"
        />
        <StatItem
          title="Chờ xử lý"
          value={stats.pendingOrders}
          icon={<Clock />}
          variant="warning"
        />
      </div>

      {/* recent shipments */}
      <div className={c("card")}>
        <div className={c("cardHeader")}>
          <h5>Đơn hàng gần đây</h5>
          <Link to="/admin/shipments" className="btn btn-link btn-sm">
            Xem tất cả
            <ArrowRight size={14} className="ms-1" />
          </Link>
        </div>

        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead>
              <tr>
                <th>Mã vận đơn</th>
                <th>Khách hàng</th>
                <th className="d-none d-md-table-cell">Tuyến</th>
                <th>Trạng thái</th>
                <th className="d-none d-lg-table-cell">Ngày tạo</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {recentShipments.map((s) => (
                <tr key={s.id}>
                  <td className="fw-semibold">{s.trackingCode}</td>
                  <td>{s.customer.fullName}</td>
                  <td className="d-none d-md-table-cell text-muted">
                    {s.fromLocation} → {s.toLocation}
                  </td>
                  <td>
                    <span className={c("status", s.status.toLowerCase())}>
                      {s.status}
                    </span>
                  </td>
                  <td className="d-none d-lg-table-cell text-muted">
                    {formatDateTime(s.createdAt)}
                  </td>
                  <td>
                    <Link
                      to={`/admin/shipments/${s.trackingCode}`}
                      className="btn btn-outline-secondary btn-sm"
                    >
                      Chi tiết
                    </Link>
                  </td>
                </tr>
              ))}

              {recentShipments.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center text-muted py-4">
                    Chưa có đơn hàng nào
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* stat card */
function StatItem({ title, value, icon, variant = "secondary" }) {
  return (
    <div className="col-12 col-sm-6 col-lg-3">
      <div className={c("statCard", variant)}>
        <div className={c("statIcon")}>{icon}</div>
        <div>
          <div className={c("statValue")}>{value}</div>
          <div className={c("statTitle")}>{title}</div>
        </div>
      </div>
    </div>
  );
}

export default AdminOverviewPage;
