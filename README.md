# Hackathon UTE

Repo mẫu cho đề giả định **xây dựng một sản phẩm và deploy lên web**. Nút **Kiểm tra kết nối** minh họa cách giao diện gọi backend qua `/api/health`. Tính năng sản phẩm sẽ được xác định khi có đề thật.

| Phần | Thư mục | Công nghệ |
| --- | --- | --- |
| Frontend | [`frontend/`](frontend/README.md) | React + Vite |
| Backend | [`backend/`](backend/README.md) | Python, dùng thư viện chuẩn |

## Chạy trên máy

Cần Node.js 22.12 trở lên, npm và Python 3.10 trở lên. Chạy hai lệnh khởi động trong hai terminal riêng, bắt đầu từ gốc repo.

### Terminal 1 · Backend

```bash
cd backend
python3 server.py
```

Backend mặc định chạy tại [127.0.0.1:8000](http://127.0.0.1:8000/api/health).

### Terminal 2 · Frontend

```bash
cd frontend
npm ci
npm run dev
```

Mở [127.0.0.1:5173](http://127.0.0.1:5173) hoặc địa chỉ Vite in ra. Bấm **Kiểm tra kết nối**. Khi hai phần chạy đúng, giao diện hiện **API đang hoạt động**. Vite chuyển các request `/api` đến backend.

## Kiểm tra nhanh

- Từ gốc repo, kiểm tra API bằng `curl --fail http://127.0.0.1:8000/api/health`. Kết quả là `{"status": "ok"}`.
- Trong `frontend`, chạy `npm run build` để tạo bản build tại `frontend/dist/`.
- Nếu cổng backend 8000 đang bận, chạy `python3 server.py --port 8001` trong `backend` và `BACKEND_URL=http://127.0.0.1:8001 npm run dev` trong `frontend`.

## Triển khai thử trên Vercel

Tạo hai Vercel project từ cùng Git repo. [Hướng dẫn triển khai nhiều project từ một repo](https://vercel.com/docs/monorepos)

| Project | Root Directory | Framework Preset |
| --- | --- | --- |
| Backend | `backend` | Other |
| Frontend | `frontend` | Vite |

1. **Deploy backend trước.** [`backend/api/health.py`](backend/api/health.py) là Python Function cho `GET /api/health`. Mở đường dẫn này dưới tên miền backend để thấy `{"status": "ok"}`. [Python Functions trên Vercel](https://vercel.com/docs/functions/runtimes/python/api-directory)
2. **Cấu hình frontend rồi deploy.** Đặt biến môi trường `BACKEND_URL` bằng địa chỉ HTTPS gốc của backend, ví dụ `https://ten-backend.vercel.app`. Bật biến này cho Production và Preview nếu dùng cả hai. [`frontend/vercel.mjs`](frontend/vercel.mjs) đọc biến khi deploy và chuyển `/api/*` sang backend. Deploy lại frontend sau khi đổi biến. [Cấu hình Vercel](https://vercel.com/docs/project-configuration/vercel-ts) · [Biến môi trường Vercel](https://vercel.com/docs/environment-variables)
3. **Kiểm tra link frontend.** Mở bằng cửa sổ ẩn danh, bấm **Kiểm tra kết nối** và xác nhận `/api/health` trên tên miền frontend cũng trả `{"status": "ok"}`. Link frontend là link dùng để demo.

## Mốc thực hiện khi có đề thật

| Mốc đề xuất | Kết quả cần đạt |
| --- | --- |
| Khi nhận đề | Chốt một luồng người dùng chính và dữ liệu trao đổi giữa frontend với backend. |
| Trước 12h | Chạy trọn luồng chính trên máy. Xem phạm vi của từng subagent trong [AGENTS.md](AGENTS.md). |
| Trước 16h | Chạy được cùng luồng đó từ một link Vercel. Nếu đề cần lưu dữ liệu, lúc này phải thử dữ liệu thật của bản demo trên web. |
| Trước khi nộp | Mở lại link ở cửa sổ ẩn danh, kiểm tra quyền truy cập và giữ lại phiên bản đã demo thành công. |
