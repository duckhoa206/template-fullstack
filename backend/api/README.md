# API

Mỗi tệp Python ở đây định nghĩa một endpoint cho Vercel. [`health.py`](health.py) xử lý `GET /api/health`, trả trạng thái cho nút **Kiểm tra kết nối** trên giao diện.

Khi thêm endpoint, đặt phần nhận yêu cầu và tạo phản hồi ở đây. Đặt logic nghiệp vụ dùng chung trong [`backend/src/`](../src/README.md). Kiểm tra cả đường dẫn trên Vercel và đường dẫn local. [Server local](../server.py) hiện chỉ phục vụ health check nên cần bổ sung định tuyến nếu mẫu có thêm endpoint.

Xem [hướng dẫn backend](../README.md) để chạy thử API hiện tại.
