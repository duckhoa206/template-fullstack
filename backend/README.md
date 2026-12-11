# Backend

Backend Python nhận yêu cầu từ frontend và trả kết quả qua API.

- [`api/`](api/README.md) chứa các endpoint mà frontend gọi.
- [`src/`](src/README.md) dành cho logic nghiệp vụ và xử lý dữ liệu khi triển khai sản phẩm.
- [`server.py`](server.py) khởi động backend trên máy.

Từ thư mục `backend/`, chạy `python3 server.py`. Mở [`/api/health` trên localhost](http://127.0.0.1:8000/api/health) để xác nhận backend trả về `{"status": "ok"}`.

Xem [README gốc](../README.md) để chạy frontend cùng backend hoặc cấu hình Vercel.
