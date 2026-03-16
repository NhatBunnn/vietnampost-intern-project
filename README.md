# ShipTrack - VietnamPost

ShipTrack là hệ thống quản lý và theo dõi vận chuyển dành cho VietnamPost, gồm hai phần: Backend (Spring Boot) và Frontend (React).

## Cấu trúc dự án

- **shiptrack-backend/**: Dịch vụ API sử dụng Spring Boot
  - Quản lý người dùng, khách hàng, đơn hàng, trạng thái vận chuyển, dashboard tổng quan
  - Tích hợp OAuth2 Google, Cloudinary, JWT, MySQL
  - Các controller chính: Auth, User, Shipment, ShipmentTracking, Customer, Dashboard
- **shiptrack-frontend/**: Giao diện web sử dụng React + Vite
  - Quản lý, tra cứu đơn hàng, người dùng, khách hàng, dashboard tổng quan
  - Đăng nhập, đăng ký, phân quyền (Admin, Staff, Customer)
  - Tra cứu vận đơn, xem chi tiết, cập nhật trạng thái

## Hướng dẫn cài đặt

### Backend

1. Cài đặt Java 17 và MySQL
2. Cấu hình các biến môi trường trong `application.properties` (Google OAuth, Cloudinary, JWT, MySQL)
3. Chạy lệnh:
   ```bash
   ./mvnw spring-boot:run
   ```

### Frontend

1. Cài đặt Node.js >= 18
2. Cài đặt dependencies:
   ```bash
   npm install
   ```
3. Chạy ứng dụng:
   ```bash
   npm run dev
   ```

## Tính năng chính

- Đăng nhập/đăng ký (OAuth2 Google, JWT)
- Quản lý người dùng, khách hàng, đơn hàng
- Tra cứu vận đơn theo mã
- Dashboard tổng quan
- Cập nhật trạng thái vận chuyển
- Quản lý phân quyền (Admin, Staff, Customer)

## Công nghệ sử dụng

- **Backend**: Spring Boot 3, Java 17, MySQL, Cloudinary, OAuth2, JWT
- **Frontend**: React 19, Vite, Bootstrap, Chart.js, Axios, React Router, i18next

## Tác giả

- VietnamPost Intern Project

## License

- Dành cho nội bộ VietnamPost
