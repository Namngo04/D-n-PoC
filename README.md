🚀 SwiftScale Flash Sale - Hệ thống E-commerce Chịu Tải Cao (Microservices)
📌 Tổng quan dự án

SwiftScale là một hệ thống thương mại điện tử chuyên biệt cho các sự kiện Flash Sale, được thiết kế để xử lý hàng ngàn yêu cầu đặt hàng đồng thời trong một giây. Dự án tập trung vào việc giải quyết hai bài toán khó nhất trong Flash Sale: Chống bán quá số lượng (Overselling) và Giảm độ trễ hệ thống (Low Latency).

🏗️ Kiến trúc Hệ thống (Architecture)

Dự án được xây dựng theo kiến trúc Microservices với các thành phần:

API Gateway (Spring Cloud Gateway): Cổng vào duy nhất, chịu trách nhiệm định tuyến (Routing) và bảo vệ hệ thống.

Service Registry (Netflix Eureka): Quản lý danh bạ và cho phép các service tự động tìm thấy nhau.

Product Service (MongoDB): Quản lý thông tin sản phẩm linh hoạt với NoSQL, hỗ trợ tốc độ đọc cao.

Inventory Service (PostgreSQL): Quản lý tồn kho thực tế, đảm bảo tính toàn vẹn dữ liệu.

Order Service (PostgreSQL + Redis + Kafka): Trái tim của hệ thống, xử lý luồng đặt hàng tốc độ cao.

🛠️ Công nghệ sử dụng (Tech Stack)

Backend: Java 21, Spring Boot 3.2.4

Microservices: Spring Cloud (Gateway, Eureka, OpenFeign)

Caching & Concurrency: Redis, Lua Script

Message Broker: Apache Kafka (Xử lý bất đồng bộ)

Database: PostgreSQL (Dữ liệu quan hệ), MongoDB (Dữ liệu document)

Infrastructure: Docker, Docker Compose

🔥 Các tính năng nổi bật đã hoàn thiện
1. Chống Overselling với Redis + Lua Script

Hệ thống không trừ kho trực tiếp trong Database truyền thống. Khi khách hàng nhấn "Mua", một đoạn mã Lua Script sẽ chạy nguyên tử (Atomic) trên Redis để kiểm tra và trừ kho trong chưa đầy 1ms. Điều này đảm bảo tuyệt đối không bao giờ xảy ra tình trạng kho bằng 0 mà vẫn có người mua được.

2. Xử lý bất đồng bộ với Kafka

Để giảm tải cho Database chính, sau khi trừ kho thành công trên RAM (Redis), hệ thống sẽ gửi một Event vào Kafka. Inventory Service sẽ đóng vai trò là Consumer để nhặt tin nhắn và cập nhật số liệu vào PostgreSQL một cách ổn định, tránh gây sốc nhiệt cho database khi tải cao.

3. Tự động hóa nạp Cache (Cache Warming)

Sử dụng Scheduled Task kết hợp với OpenFeign để tạo ra một "con Bot" thông minh. Bot này định kỳ quét các sản phẩm đang ở trạng thái ACTIVE từ MongoDB và tự động nạp số lượng tồn kho lên Redis trước khi giờ Flash Sale bắt đầu.

4. Database per Service

Mỗi Microservice sở hữu một Database riêng biệt (inventory_db, order_db, flashsale_products), tuân thủ nghiêm ngặt nguyên tắc độc lập và dễ dàng mở rộng (Scaling) của kiến trúc Microservices.

🚦 Luồng xử lý dữ liệu (Data Flow)

Client ➔ API Gateway ➔ Order Service (Trừ kho Redis & Bắn Kafka) ➔ Inventory Service (Nhận Kafka & Ghi DB)

🚀 Hướng dẫn khởi động

Hạ tầng:

code
Bash
download
content_copy
expand_less
docker-compose up -d

Khởi tạo Database:
Chạy file init.sql trong thư mục init-db để tạo cấu trúc bảng và database mẫu.

Chạy các Service theo thứ tự:
Eureka Server ➔ API Gateway ➔ Product Service ➔ Inventory Service ➔ Order Service.

Dự án đang trong quá trình hoàn thiện các module Security (JWT) và Stress Testing.

