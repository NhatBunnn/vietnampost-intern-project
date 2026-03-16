import { useState } from "react";
import { bindClass } from "@utils/classnames";
import styles from "./HomePage.module.scss";
import {
  Search,
  Package,
  MapPin,
  Scale,
  DollarSign,
  Calendar,
  Truck,
  CheckCircle2,
} from "lucide-react";
import useHomePage from "./useHomePage";
import { formatDateTime } from "@utils/date";

const c = bindClass(styles);

function HomePage() {
  // hooks
  const {
    getTrackingByShipmentCode,
    getShipmentByTrackingCode,
    shipment,
    tracking,
    loading,
  } = useHomePage();

  // state
  const [trackingCode, setTrackingCode] = useState("");
  const [searched, setSearched] = useState(false);

  console.log("tracking ", tracking);

  const handleSearch = () => {
    setSearched(true);
    getTrackingByShipmentCode(trackingCode.trim());
    getShipmentByTrackingCode(trackingCode.trim());
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className={c("wrapper")}>
      {/* Hero Section */}
      <section className={c("hero")}>
        <div className={c("container")}>
          <h1 className={c("heroTitle")}>
            Track your package <br /> <span>Global & Fast</span>
          </h1>
          <p className={c("heroSubtitle")}>
            Experience seamless shipment tracking with real-time updates for
            domestic and international deliveries.
          </p>

          <div className={c("searchBox")}>
            <input
              type="text"
              placeholder="Enter tracking number (e.g., VCN24010001)"
              value={trackingCode}
              onChange={(e) => setTrackingCode(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button onClick={handleSearch}>
              <Search size={20} />
            </button>
          </div>

          <div className={c("sampleTags")}>
            <span onClick={() => setTrackingCode("VCN24010001")}>
              VCN24010001
            </span>
            <span>VCN882910</span>
            <span>INTL99201</span>
          </div>
        </div>
      </section>

      {/* Result Section */}
      {searched && (
        <section className={`container ${c("resultSection")}`}>
          {!shipment && (
            <div className={c("emptyState")}>
              <Package size={48} className="text-muted mb-3" strokeWidth={1} />
              <h5>Order not found</h5>
              <p>
                We could not find any shipment with ID{" "}
                <strong>{trackingCode}</strong>.
                <br />
                Please check your tracking number and try again.
              </p>
            </div>
          )}

          {shipment && (
            <div className={c("resultCard")}>
              <div className={c("cardHeader")}>
                <div>
                  <div className={c("trackingId")}>{shipment.trackingCode}</div>
                  <div className="text-muted d-flex align-items-center gap-2">
                    <span className="text-secondary small">
                      Created: {formatDateTime(shipment.createdAt)}
                    </span>
                  </div>
                </div>
                <div className={c("statusBadge")}>
                  <Truck size={14} />
                  {shipment.status}
                </div>
              </div>

              <div className={c("cardBody")}>
                <div className={c("infoGrid")}>
                  <div className={c("infoItem")}>
                    <small>FROM - TO</small>
                    <div>
                      {shipment.fromLocation} → {shipment.toLocation}
                    </div>
                  </div>
                  <div className={c("infoItem")}>
                    <small>WEIGHT</small>
                    <div>{shipment.weight} kg</div>
                  </div>
                  <div className={c("infoItem")}>
                    <small>SHIPPING FEE</small>
                    <div>{shipment.totalPrice} ₫</div>
                  </div>
                  <div className={c("infoItem")}>
                    <small>ESTIMATED</small>
                    <div>{formatDateTime(shipment.estimatedDelivery)}</div>
                  </div>
                </div>

                <h5 className={c("timelineTitle")}>Shipment History</h5>

                <ul className={c("timeline")}>
                  {tracking.length > 0 &&
                    tracking.map((item) => (
                      <li className={c("active")}>
                        <div className={c("timelineContent")}>
                          <h6>{item.status}</h6>
                          <p>{item.location}</p>
                          <small>{formatDateTime(item.updatedTime)}</small>
                        </div>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default HomePage;
