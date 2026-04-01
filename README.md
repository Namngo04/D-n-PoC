🚀 SwiftScale Flash Sale - Fullstack Microservices System
Hệ thống Thương mại điện tử Chịu tải cao & Xử lý thời gian thực

SwiftScale là giải pháp thương mại điện tử toàn diện được thiết kế để xử lý kịch bản Flash Sale, nơi hệ thống phải đối mặt với hàng chục ngàn yêu cầu đặt hàng đồng thời. Dự án kết hợp sức mạnh của kiến trúc Microservices backend và giao diện React hiện đại.

🏗️ Kiến trúc Hệ thống (Architecture)

Hệ thống được chia thành các thành phần độc lập, giao tiếp qua REST API và Message Broker:

SwiftScale UI (React + Vite): Giao diện người dùng mượt mà, phản hồi thời gian thực.

API Gateway (Spring Cloud Gateway): Định tuyến thông minh và bảo mật hệ thống.

Service Registry (Eureka): Quản lý trạng thái và danh bạ dịch vụ.

Product Service (MongoDB): Quản lý 60+ sản phẩm với thông số kỹ thuật chi tiết.

Inventory Service (PostgreSQL): Quản lý kho hàng, cập nhật dữ liệu từ Kafka.

Order Service (PostgreSQL + Redis + Kafka): Xử lý đặt hàng thần tốc (Trái tim hệ thống).

🛠️ Công nghệ sử dụng (Tech Stack)
Thành phần	Công nghệ
Frontend	React 18, Vite, Tailwind CSS, Lucide Icons, Axios
Backend	Java 21, Spring Boot 3.2.4, Spring Data JPA/MongoDB
Microservices	Spring Cloud (Gateway, Eureka, OpenFeign)
Caching	Redis + Lua Script (Atomic Operations)
Messaging	Apache Kafka (Asynchronous Processing)
Database	PostgreSQL 15, MongoDB 6.0
DevOps	Docker, Docker Compose
🔥 Các tính năng nổi bật & Cải tiến mới
1. 🛡️ Cơ chế Chống Overselling (Tối ưu nhất thực tế)

Thay vì sử dụng Lock trong Database gây chậm hệ thống, SwiftScale sử dụng Lua Script chạy trực tiếp trên Redis.

Tính nguyên tử (Atomicity): Kiểm tra tồn kho và trừ hàng được thực hiện trong 1 bước duy nhất trên RAM.

Tốc độ: Xử lý hàng ngàn giao dịch/giây với độ trễ < 2ms.

Chính xác: Đảm bảo không bao giờ bán quá số lượng thực tế dù có hàng nghìn người cùng bấm "Mua" một lúc.

2. 🎨 Giao diện Người dùng Hiện đại (SwiftScale UI)

Real-time Countdown: Bộ đếm ngược Flash Sale thời gian thực chính xác đến từng giây.

Product Specs: Hiển thị thông số kỹ thuật chi tiết dưới dạng bảng chuyên nghiệp.

Order Tracking: Trang lịch sử đơn hàng và chi tiết đơn hàng trực quan.

UX/UI: Tích hợp Toast notification, Loading spinners và Responsive design (Mobile friendly).

3. ⚡ Xử lý Bất đồng bộ với Kafka

Luồng đặt hàng được tách rời:
Client ➔ Redis (Trừ kho) ➔ Kafka (Bắn Event) ➔ Inventory Service (Ghi DB sau).
Giúp hệ thống phản hồi kết quả cho khách hàng ngay lập tức mà không cần đợi Database SQL (vốn rất chậm) ghi dữ liệu.

4. 🗂️ Database per Service & Data Seeding

Tuân thủ nguyên tắc độc lập dữ liệu giữa các dịch vụ.

Cải tiến: Bộ script init-mongo.js và init.sql được thiết kế lại để nạp tự động 60+ sản phẩm chất lượng cao với hình ảnh thực tế và tồn kho đồng bộ.

🚦 Luồng xử lý (Data Flow)

Người dùng thao tác trên UI ➔ Gửi yêu cầu qua Gateway (8080).

Order Service thực thi Lua Script trên Redis để giữ chỗ hàng hóa.

Nếu thành công, Kafka nhận tin nhắn ➔ Inventory Service cập nhật Postgres vĩnh viễn.

Người dùng nhận thông báo "Thành công" trên UI chỉ sau vài mili giây.

🚀 Hướng dẫn khởi động nhanh
1. Hạ tầng (Docker)

   docker-compose up -d
2. Khởi tạo dữ liệu

Dùng IntelliJ Database Tool chạy init.sql cho Postgres.

Dùng MongoDB Console chạy init-mongo.js để nạp sản phẩm mẫu.

3. Chạy Backend (Theo thứ tự)

Eureka Server (8761) ➔ API Gateway (8080) ➔ Product/Inventory/Order Services.

4. Chạy Frontend
      cd flashsale-ui
   npm install
   npm run dev

⭐ SwiftScale - Không chỉ là một dự án, đó là giải pháp cho bài toán quy mô lớn!