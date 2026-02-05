# Backend

Mô tả ngắn
- Backend sử dụng Spring Boot, cung cấp REST API và WebSocket (STOMP) cho chat realtime.

Yêu cầu
- Java 21 (khuyến nghị)  
- Maven
- Docker & Docker Compose

Cấu hình (application.yml)
- Cấu hình chính nằm trong `src/main/resources/application.yaml`
- Các setting quan trọng:
  - `spring.datasource.*` — URL/username/password của DB  
  - JWT / Security: secret, expiration, các thiết lập liên quan

Chạy ứng dụng (cách nhanh)
- Chạy trực tiếp (dev/máy dev có Java 21):
  ```bash
  mvn spring-boot:run
  ```
  Hoặc build và chạy jar:
  ```bash
  mvn clean package
  java -jar target/chat-be-*.jar
  ```

-- Hoặc dùng Docker Compose (nếu bạn có `docker-compose.yml`):
1. Tạo hoặc điều chỉnh `docker-compose.yml` để bao gồm service app và DB (ví dụ MySQL/Postgres).
2. Chạy:
   ```bash
   docker compose up -d
   ```

Các endpoint quan trọng
- REST:
  - `POST /api/v1/users` — tạo người dùng mới (đăng ký) 
  - `POST /api/v1/auth/login` — đăng nhập  
  - `POST /api/v1/auth/logout` — đăng xuất   
  - `GET /api/v1/users/search?search={q}` — tìm người dùng (LIKE/search)
  - `POST /api/v1/conversations` — tạo conversation 
  - `GET /api/v1/conversations/my-conversation` — lấy conversation của user   
  - `GET /api/v1/chat/{conversationId}` — lấy lịch sử tin nhắn (paging)
 - WebSocket / STOMP:
   - STOMP endpoint: `/ws` (SockJS)  
   - Client subscribe: `/user/queue/chat` để nhận tin nhắn realtime  
   - Client gửi message: tới destination `/app/chat`

Ví dụ lệnh (curl) — thay `API_BASE` thành URL backend, thay `<TOKEN>`/`{conversationId}` tương ứng:

- Tạo user (đăng ký)
```bash
curl -X POST "http://localhost:8080/api/v1/users" \
  -H "Content-Type: application/json" \
  -d '{"username":"john","email":"john@example.com","password":"yourPassword"}'
```

- Đăng nhập (lấy token)
```bash
curl -X POST "http://localhost:8080/api/v1/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"username":"john","password":"yourPassword"}'
```

- Đăng xuất
```bash
curl -X POST "http://localhost:8080/api/v1/auth/logout" \
  -H "Authorization: Bearer <TOKEN>"
```

- Tìm người dùng
```bash
curl -X GET "http://localhost:8080/api/v1/users/search?search=anh" \
  -H "Authorization: Bearer <TOKEN>"
```

- Tạo conversation
```bash
curl -X POST "http://localhost:8080/api/v1/conversations" \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"participantIds":["<OTHER_USER_ID>"],"conversationType":"PRIVATE"}'
```

- Lấy conversation của tôi (paging)
```bash
curl -X GET "http://localhost:8080/api/v1/conversations/my-conversation?page=1&size=20" \
  -H "Authorization: Bearer <TOKEN>"
```

- Lấy tin nhắn theo conversation
```bash
curl -X GET "http://localhost:8080/api/v1/chat/{conversationId}?page=1&size=20" \
  -H "Authorization: Bearer <TOKEN>"
```


