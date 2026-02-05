# Websocket Chat — Tổng quan

Đây là dự án chat realtime mẫu gồm hai phần:
- `chat-be` — Backend (Spring Boot) cung cấp REST API và WebSocket (STOMP)
- `chat-fe/chat` — Frontend (Next.js) sử dụng STOMP over SockJS để nhận/gửi tin nhắn realtime

**Tính năng chính**
- Chat realtime với STOMP/WebSocket (send -> `/app/chat`, subscribe -> `/user/queue/chat`)
- Lưu lịch sử tin nhắn và API lấy tin nhắn theo `conversationId` (paging)
- Quản lý người dùng, tạo conversation, tìm kiếm user

Yêu cầu
- Node.js (phiên bản LTS khuyến nghị) để chạy frontend
- Java 21 và Maven để chạy backend (hoặc Docker Compose nếu dùng container)

Chạy nhanh (local)

Đầu tiên, nếu dùng database trong container:
```bash
docker compose up -d
```

Sau đó:
- Frontend:
  ```bash
  cd chat-fe/chat
  npm install
  npm run dev
  # Mở http://localhost:3000
  ```

- Backend (dev bằng Maven):
  ```bash
  cd chat-be
  mvn spring-boot:run
  # Hoặc build và chạy jar:
  mvn clean package
  java -jar target/*.jar
  ```

- Backend (chạy trong container với app + DB):
  ```bash
  docker compose up -d  # nếu chưa chạy
  docker compose logs -f
  ```

Cấu hình môi trường
- Backend: chỉnh `src/main/resources/application.yml` (DB, JWT, port, v.v.)
- Frontend: tạo `.env.local` với `NEXT_PUBLIC_API_BASE=http://localhost:8080` nếu cần

Các endpoint quan trọng (ví dụ)
- `POST /api/v1/auth/login` — đăng nhập
- `POST /api/v1/auth/logout` — đăng xuất
- `POST /api/v1/users` — tạo user
- `GET /api/v1/users/search?search={q}` — tìm user
- `POST /api/v1/conversations` — tạo conversation
- `GET /api/v1/conversations/my-conversation` — lấy conversation của user
- `GET /api/v1/chat/{conversationId}` — lấy lịch sử tin nhắn (paging)

WebSocket (STOMP)
- STOMP endpoint (SockJS): `/ws`
- Client gửi message: destination `/app/chat`
- Client subscribe để nhận message cá nhân: `/user/queue/chat`

