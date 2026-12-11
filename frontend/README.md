# Frontend

Giao diện dùng React và Vite. Mã giao diện nằm trong [`src/`](src/README.md).

Từ thư mục `frontend/`, chạy các lệnh sau.

```bash
npm ci
npm run dev
```

Mở địa chỉ Vite in ra. Để thử nút **Kiểm tra kết nối**, khởi động [backend Python](../backend/README.md) trước. [`vite.config.js`](vite.config.js) chuyển yêu cầu `/api` khi chạy local, còn [`vercel.mjs`](vercel.mjs) làm việc đó khi deploy.

Chạy `npm run build` để kiểm tra bản build. Xem [README gốc](../README.md) để cấu hình Vercel.
