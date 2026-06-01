# DANH SÁCH API BACKEND HỆ THỐNG THI TRẮC NGHIỆM TRỰC TUYẾN

**Base URL:** `http://localhost:5000/api`

Với các API cần đăng nhập, frontend cần gửi kèm token:

```http
Authorization: Bearer <token>
```

---

## 1. API xác thực người dùng

| STT | Method | Endpoint            | Quyền truy cập | Chức năng                         |
| --- | ------ | ------------------- | -------------- | --------------------------------- |
| 1   | POST   | `/auth/register`    | Public         | Đăng ký tài khoản sinh viên       |
| 2   | POST   | `/auth/login`       | Public         | Đăng nhập sinh viên               |
| 3   | POST   | `/auth/admin/login` | Public         | Đăng nhập quản trị viên           |
| 4   | GET    | `/auth/me`          | Đã đăng nhập   | Lấy thông tin người dùng hiện tại |

---

## 2. API quản lý kỳ thi

| STT | Method | Endpoint           | Quyền truy cập | Chức năng                    |
| --- | ------ | ------------------ | -------------- | ---------------------------- |
| 1   | GET    | `/exams`           | Đã đăng nhập   | Lấy danh sách tất cả kỳ thi  |
| 2   | GET    | `/exams/available` | Sinh viên      | Lấy danh sách kỳ thi đang mở |
| 3   | GET    | `/exams/:id`       | Đã đăng nhập   | Xem chi tiết một kỳ thi      |
| 4   | POST   | `/exams`           | Admin          | Tạo kỳ thi mới               |
| 5   | PUT    | `/exams/:id`       | Admin          | Cập nhật thông tin kỳ thi    |
| 6   | DELETE | `/exams/:id`       | Admin          | Xóa kỳ thi                   |
| 7   | POST   | `/exams/:id/start` | Sinh viên      | Bắt đầu làm bài thi          |

---

## 3. API quản lý câu hỏi

| STT | Method | Endpoint                  | Quyền truy cập | Chức năng                         |
| --- | ------ | ------------------------- | -------------- | --------------------------------- |
| 1   | GET    | `/questions/exam/:examId` | Đã đăng nhập   | Lấy danh sách câu hỏi theo kỳ thi |
| 2   | POST   | `/questions/exam/:examId` | Admin          | Thêm câu hỏi vào kỳ thi           |
| 3   | PUT    | `/questions/:id`          | Admin          | Cập nhật nội dung câu hỏi         |
| 4   | DELETE | `/questions/:id`          | Admin          | Xóa câu hỏi                       |

---

## 4. API làm bài và kết quả thi

| STT | Method | Endpoint                 | Quyền truy cập | Chức năng                                |
| --- | ------ | ------------------------ | -------------- | ---------------------------------------- |
| 1   | POST   | `/results/submit`        | Sinh viên      | Nộp bài thi và tự động chấm điểm         |
| 2   | GET    | `/results/me`            | Sinh viên      | Xem lịch sử kết quả thi của bản thân     |
| 3   | GET    | `/results/:id`           | Đã đăng nhập   | Xem chi tiết một kết quả thi             |
| 4   | GET    | `/results`               | Admin          | Xem toàn bộ kết quả thi                  |
| 5   | GET    | `/results/users/:userId` | Admin          | Xem kết quả thi của một sinh viên cụ thể |

---

## 5. API quản lý sinh viên

| STT | Method | Endpoint     | Quyền truy cập | Chức năng                    |
| --- | ------ | ------------ | -------------- | ---------------------------- |
| 1   | GET    | `/users`     | Admin          | Lấy danh sách sinh viên      |
| 2   | POST   | `/users`     | Admin          | Thêm sinh viên mới           |
| 3   | PUT    | `/users/:id` | Admin          | Cập nhật thông tin sinh viên |
| 4   | DELETE | `/users/:id` | Admin          | Xóa sinh viên                |

---

## 6. API thống kê

| STT | Method | Endpoint          | Quyền truy cập | Chức năng                           |
| --- | ------ | ----------------- | -------------- | ----------------------------------- |
| 1   | GET    | `/stats/overview` | Admin          | Lấy thống kê tổng quan hệ thống     |
| 2   | GET    | `/stats/monthly`  | Admin          | Lấy thống kê kết quả thi theo tháng |

---

# DANH SÁCH API THEO TỪNG TRANG FRONTEND

| Trang frontend            | API backend tương ứng                                                                                                        |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `Login.tsx`               | `POST /api/auth/login`, `POST /api/auth/register`                                                                            |
| `AdminLogin.tsx`          | `POST /api/auth/admin/login`                                                                                                 |
| `Dashboard.tsx`           | `GET /api/exams/available`, `GET /api/results/me`                                                                            |
| `ExamList.tsx`            | `GET /api/exams`, `GET /api/exams/available`                                                                                 |
| `TakeExam.tsx`            | `POST /api/exams/:id/start`, `POST /api/results/submit`                                                                      |
| `ExamResult.tsx`          | `GET /api/results/:id`                                                                                                       |
| `AdminDashboard.tsx`      | `GET /api/stats/overview`                                                                                                    |
| `AdminExams.tsx`          | `GET /api/exams`, `POST /api/exams`, `PUT /api/exams/:id`, `DELETE /api/exams/:id`                                           |
| `AdminExamEditor.tsx`     | `GET /api/questions/exam/:examId`, `POST /api/questions/exam/:examId`, `PUT /api/questions/:id`, `DELETE /api/questions/:id` |
| `AdminUsers.tsx`          | `GET /api/users`, `POST /api/users`, `PUT /api/users/:id`, `DELETE /api/users/:id`                                           |
| `AdminStats.tsx`          | `GET /api/stats/overview`, `GET /api/stats/monthly`                                                                          |
| `AdminStudentResults.tsx` | `GET /api/results`, `GET /api/results/users/:userId`                                                                         |

---

# LUỒNG API CHÍNH KHI SINH VIÊN LÀM BÀI

1. Sinh viên đăng nhập hệ thống
   `POST /api/auth/login`

2. Sinh viên xem danh sách kỳ thi đang mở
   `GET /api/exams/available`

3. Sinh viên bắt đầu làm bài
   `POST /api/exams/:id/start`

4. Backend tạo phiên làm bài và trả về danh sách câu hỏi.

5. Sinh viên nộp bài
   `POST /api/results/submit`

6. Backend tự động chấm điểm, lưu kết quả và trả về điểm số.

7. Sinh viên xem lại kết quả
   `GET /api/results/:id`
