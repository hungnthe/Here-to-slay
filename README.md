# Trạm tín hiệu

Monorepo mẫu cho game multiplayer dùng pnpm. Người chơi tạo phòng, chia sẻ mã và cùng gửi 12 xung để kích hoạt trạm. NestJS xử lý luật chơi, ghi năng lượng vào PostgreSQL rồi phát trạng thái mới đến các trình duyệt qua Socket.IO.

## Chạy bằng Docker Compose

Cần Docker có Compose v2 trở lên. Tại thư mục gốc, sao chép cấu hình lần đầu và khởi động dịch vụ.

```powershell
Copy-Item .env.example .env
docker compose up -d --build --wait
```

Trên Linux hoặc macOS, dùng `cp .env.example .env` cho bước sao chép. Mở [sảnh chơi](http://localhost:8080), tạo phòng, rồi nhập mã ở một trình duyệt khác. API tự áp dụng migration trước khi mở cổng. Kiểm tra kết nối cơ sở dữ liệu qua [API health](http://localhost:8080/api/health).

Đổi `WEB_PORT` trong `.env` nếu cần dùng cổng khác. PostgreSQL mở ở `127.0.0.1:5434` cho công cụ phát triển. Mật khẩu mẫu dành cho máy cá nhân. Khi tạo môi trường mới, đặt mật khẩu riêng dùng ký tự an toàn trong URL và cập nhật `DATABASE_URL` tương ứng.

```sh
docker compose logs -f api
docker compose down
```

Volume `station-data` giữ dữ liệu phòng khi dừng Compose.

## Phát triển cục bộ

Dùng Node.js 22.13 trở lên và pnpm theo trường `packageManager`. Sau khi tạo `.env`, chạy các lệnh sau. Nếu đã có pnpm đúng phiên bản thì có thể bỏ qua bước Corepack.

```sh
corepack enable
pnpm install --frozen-lockfile
docker compose up -d --wait db
pnpm db:migrate
pnpm dev
```

Mở [Vite dev server](http://localhost:5173). Vite chuyển tiếp `/api` và `/socket.io` đến NestJS ở cổng 3000. Khi chuyển từ bản Docker sang chế độ phát triển, có thể dừng hai dịch vụ ứng dụng bằng `docker compose stop web api`.

## Cấu trúc

| Đường dẫn | Vai trò |
| --- | --- |
| `apps/web` | React, Vite và TypeScript. Zustand lưu trạng thái phòng và kết nối. |
| `apps/api` | NestJS cung cấp REST và Socket.IO. Prisma đọc và ghi PostgreSQL. |
| `apps/api/prisma` | Schema và migration SQL được quản lý cùng mã nguồn. |
| `packages/engine` | Luật nạp năng lượng thuần TypeScript, schema Zod, kiểu sự kiện dùng chung và unit test. |
| `e2e` | Playwright kiểm tra hai phiên trình duyệt độc lập và xử lý mã phòng sai. |
| `deploy/nginx.conf` | Phục vụ bản build React và chuyển tiếp HTTP, WebSocket. |
| `.github/workflows/ci.yml` | GitHub Actions chạy unit test, build Compose và chạy E2E khi push hoặc mở pull request. |

## Kiểm thử

```sh
pnpm test
pnpm build
```

Để chạy E2E, khởi động bản Docker tại cổng 8080 trước rồi chạy:

```sh
pnpm exec playwright install chromium
pnpm test:e2e
```

Biến `E2E_BASE_URL` cho phép chọn địa chỉ khác, ví dụ `http://127.0.0.1:5173` khi kiểm thử bản dev. E2E tạo phòng mới trong cơ sở dữ liệu của môi trường đang kiểm tra.

## Giao tiếp

| Giao diện | Hành vi |
| --- | --- |
| `POST /api/rooms` | Tạo phòng và trả về `{ code, charge }`. |
| `GET /api/health` | Kiểm tra API và truy vấn PostgreSQL. |
| `room:join` | Client gửi mã phòng qua Socket.IO. Server xác thực mã bằng Zod và trả về trạng thái qua acknowledgement. |
| `room:pulse` | Thành viên gửi mã phòng để cộng một xung. Server kiểm tra năng lượng hiện tại khi cập nhật để xử lý nhiều lượt gửi đồng thời. |
| `room:state` | Server phát trạng thái đã lưu đến cả phòng. Khi kết nối lại, client tự vào lại phòng và đọc trạng thái mới. |
