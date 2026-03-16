import AdminLayout from "@layouts/AdminLayout/AdminLayout";
import HeaderLayout from "@layouts/HeaderLayout/HeaderLayout";
import AdminOverviewPage from "@pages/AdminPage/AdminOverviewPage/AdminOverviewPage";
import HomePage from "@pages/HomePage/HomePage";
import {
  CustomerDetailPage,
  CustomerPage,
  EditShipmentPage,
  LoginPage,
  NewShipmentPage,
  NotFoundPage,
  ShipmentDetailPage,
  ShipmentPage,
  UserPage,
} from "@pages/index";

const publicRoutes = [
  // Main pages
  {
    path: "/",
    Page: HomePage,
    Layout: HeaderLayout,
  },

  // Admin pages
  {
    path: "/admin",
    Page: AdminOverviewPage,
    Layout: AdminLayout,
  },

  {
    path: "/admin/customers",
    Page: CustomerPage,
    Layout: AdminLayout,
  },

  {
    path: "/admin/shipments",
    Page: ShipmentPage,
    Layout: AdminLayout,
  },

  {
    path: "/admin/users",
    Page: UserPage,
    Layout: AdminLayout,
  },

  {
    path: "/admin/shipments/new",
    Page: NewShipmentPage,
    Layout: AdminLayout,
  },

  {
    path: "/admin/shipments/:trackingCode/edit",
    Page: EditShipmentPage,
    Layout: AdminLayout,
  },

  {
    path: "/admin/shipments/:trackingCode",
    Page: ShipmentDetailPage,
    Layout: AdminLayout,
  },

  {
    path: "/admin/customers/:id",
    Page: CustomerDetailPage,
    Layout: AdminLayout,
  },

  // Auth pages
  {
    path: "/login",
    Page: LoginPage,
  },

  // Fall back page
  {
    path: "*",
    Page: NotFoundPage,
    Layout: null,
  },
];

const privateRoutes = [];

export { publicRoutes, privateRoutes };
