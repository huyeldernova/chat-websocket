# Frontend (chat) — Hướng dẫn
- Ứng dụng frontend cho chat realtime sử dụng Next.js + Axios + STOMP over SockJS.
Cấu hình
- Tập tin cấu hình môi trường (ví dụ `.env.local`):  
  - `NEXT_PUBLIC_API_BASE` — URL backend (mặc định `http://localhost:8080`)

Chạy trong môi trường phát triển
1. Cài phụ thuộc:
   ```bash
   npm install
   ```
   Hoặc ngắn gọn:
   ```bash
   npm i
   ```
2. Chạy dev:
   ```bash
   npm run dev
   ```
3. Mở trình duyệt: `http://localhost:3000`


Chi tiết mã nguồn và các endpoint xem trực tiếp trong thư mục `src/`.

