# Backend - Online Exam System

Backend này dùng **NodeJS + Express + MySQL** và tổ chức code theo mô hình gần MVC:

```txt
routes -> controllers -> models -> database
```

## 1. Cài đặt

```bash
cd backend
npm install
cp .env.example .env
```

Sửa thông tin MySQL trong file `.env`:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=mat_khau_mysql_cua_ban
DB_NAME=online_exam_db
JWT_SECRET=doi_chuoi_bi_mat_nay
```

## 2. Tạo database mẫu

Mở MySQL Workbench/phpMyAdmin/terminal rồi chạy lần lượt:

```sql
source database/schema.sql;
source database/seed.sql;
```

Hoặc copy toàn bộ nội dung 2 file `database/schema.sql` và `database/seed.sql` vào MySQL rồi chạy.

## 3. Chạy server

```bash
npm run dev
```

Server mặc định chạy tại:

```txt
http://localhost:5000
```

Health check:

```txt
GET http://localhost:5000/api/health
```

## 4. Tài khoản mẫu

Quản trị viên:

```txt
Email: admin@exam.local
Password: admin123
```

Sinh viên:

```txt
Email: anvn@ptit.edu.vn
Password: 123456
```

hoặc đăng nhập bằng mã sinh viên:

```txt
Student ID: B21DCCN001
Password: 123456
```

## 5. Nhóm API chính

| Nhóm | API | Ý nghĩa |
|---|---|---|
| Auth | `POST /api/auth/login` | Đăng nhập sinh viên |
| Auth | `POST /api/auth/admin/login` | Đăng nhập admin |
| Auth | `GET /api/auth/me` | Lấy thông tin tài khoản hiện tại |
| Exams | `GET /api/exams` | Lấy danh sách kỳ thi |
| Exams | `POST /api/exams` | Admin tạo kỳ thi |
| Exams | `PUT /api/exams/:id` | Admin sửa kỳ thi |
| Exams | `DELETE /api/exams/:id` | Admin xóa kỳ thi |
| Exams | `POST /api/exams/:id/start` | Sinh viên bắt đầu làm bài |
| Questions | `GET /api/questions/exam/:examId` | Lấy câu hỏi theo kỳ thi |
| Questions | `POST /api/questions/exam/:examId` | Admin thêm câu hỏi |
| Questions | `PUT /api/questions/:id` | Admin sửa câu hỏi |
| Questions | `DELETE /api/questions/:id` | Admin xóa câu hỏi |
| Results | `POST /api/results/submit` | Nộp bài và chấm điểm |
| Results | `GET /api/results/me` | Sinh viên xem lịch sử kết quả |
| Results | `GET /api/results` | Admin xem toàn bộ kết quả |
| Users | `GET /api/users` | Admin xem danh sách sinh viên |
| Users | `POST /api/users` | Admin thêm sinh viên |
| Stats | `GET /api/stats/overview` | Thống kê tổng quan |
| Stats | `GET /api/stats/monthly` | Thống kê theo tháng |

## 6. Gợi ý nối với frontend

Project frontend hiện vẫn đang dùng `src/app/data/mockData.ts`. Mình đã thêm file:

```txt
src/app/services/api.ts
```

Khi muốn nối thật, thay các đoạn import `mockData` bằng các hàm trong `api.ts`, ví dụ:

```ts
import { api } from "../services/api";

const exams = await api.exams.list();
```

Token đăng nhập nên lưu vào `localStorage`:

```ts
localStorage.setItem("token", data.token);
```
