USE online_exam_db;

-- Passwords:
-- admin@exam.local / admin123
-- all students / 123456
INSERT INTO users (id, name, student_code, email, password_hash, role, faculty, class_name, status) VALUES
('11111111-1111-1111-1111-111111111111', 'Quản trị viên', 'ADMIN', 'admin@exam.local', 'pbkdf2$120000$64be22f9c420da394a100bbd0ddc89cb$d2903d8d37b99a8b873d0205071088bac2a4d6014c24efa424da1aa6c4ce7168', 'admin', 'Công nghệ thông tin', 'ADMIN', 'active'),
('22222222-2222-2222-2222-222222222221', 'Nguyễn Văn An', 'B21DCCN001', 'anvn@ptit.edu.vn', 'pbkdf2$120000$473431459e033998a59e766a7fa5af57$885e526a569b242b863ef4135715bf7f32c8a1e207009d3dcf2e11e5ec4c07dd', 'student', 'Công nghệ thông tin', 'D21CQCN01-B', 'active'),
('22222222-2222-2222-2222-222222222222', 'Trần Thị Bích', 'B21DCCN002', 'bichtt@ptit.edu.vn', 'pbkdf2$120000$473431459e033998a59e766a7fa5af57$885e526a569b242b863ef4135715bf7f32c8a1e207009d3dcf2e11e5ec4c07dd', 'student', 'Công nghệ thông tin', 'D21CQCN01-B', 'active'),
('22222222-2222-2222-2222-222222222223', 'Lê Văn Cường', 'B21DCAT003', 'cuonglv@ptit.edu.vn', 'pbkdf2$120000$473431459e033998a59e766a7fa5af57$885e526a569b242b863ef4135715bf7f32c8a1e207009d3dcf2e11e5ec4c07dd', 'student', 'Kỹ thuật điện tử', 'D21CQVT01-B', 'active'),
('22222222-2222-2222-2222-222222222224', 'Phạm Thị Dung', 'B21DCAT004', 'dungpt@ptit.edu.vn', 'pbkdf2$120000$473431459e033998a59e766a7fa5af57$885e526a569b242b863ef4135715bf7f32c8a1e207009d3dcf2e11e5ec4c07dd', 'student', 'Quản trị kinh doanh', 'D21CQQT01-B', 'inactive'),
('22222222-2222-2222-2222-222222222225', 'Hoàng Văn Đức', 'B21DCCN005', 'duchv@ptit.edu.vn', 'pbkdf2$120000$473431459e033998a59e766a7fa5af57$885e526a569b242b863ef4135715bf7f32c8a1e207009d3dcf2e11e5ec4c07dd', 'student', 'Công nghệ thông tin', 'D21CQCN02-B', 'active');

INSERT INTO exams (id, name, subject, description, exam_type, access_type, duration, question_count, start_time, end_time, status, created_by) VALUES
('33333333-3333-3333-3333-333333333331', 'Kiểm tra giữa kỳ - Lập trình Web', 'Lập trình Web', 'Kiểm tra kiến thức HTML, CSS, JavaScript và React cơ bản.', 'midterm', 'scheduled', 60, 8, '2025-03-10 08:00:00', '2025-03-10 10:00:00', 'ended', '11111111-1111-1111-1111-111111111111'),
('33333333-3333-3333-3333-333333333332', 'Thi cuối kỳ - Cơ sở dữ liệu', 'Cơ sở dữ liệu', 'Kiểm tra SQL, thiết kế CSDL quan hệ, khóa chính, khóa ngoại và chuẩn hóa.', 'final', 'scheduled', 90, 6, '2026-06-10 08:00:00', '2026-06-10 10:00:00', 'active', '11111111-1111-1111-1111-111111111111'),
('33333333-3333-3333-3333-333333333333', 'Kiểm tra cuối kỳ - Mạng máy tính', 'Mạng máy tính', 'Kiểm tra mô hình OSI, TCP/IP, địa chỉ IP và bảo mật mạng.', 'final', 'scheduled', 75, 0, '2026-06-20 08:00:00', '2026-06-20 10:00:00', 'upcoming', '11111111-1111-1111-1111-111111111111'),
('33333333-3333-3333-3333-333333333334', 'Giữa kỳ - Lập trình hướng đối tượng', 'Lập trình Java', 'Kiểm tra OOP với Java: lớp, đối tượng, kế thừa, đa hình.', 'midterm', 'scheduled', 60, 6, '2025-02-20 08:00:00', '2025-02-20 10:00:00', 'ended', '11111111-1111-1111-1111-111111111111'),
('33333333-3333-3333-3333-333333333335', 'Luyện tập - An toàn thông tin', 'An toàn thông tin', 'Bài luyện tập về mã hóa, xác thực và lỗ hổng bảo mật phổ biến.', 'practice', 'free', 45, 0, '2026-06-01 08:00:00', '2026-12-31 23:59:59', 'active', '11111111-1111-1111-1111-111111111111');

INSERT INTO questions (id, exam_id, content, option_a, option_b, option_c, option_d, correct_answer, explanation) VALUES
('44444444-4444-4444-4444-444444444401', '33333333-3333-3333-3333-333333333331', 'HTML là viết tắt của từ gì?', 'HyperText Markup Language', 'High Technology Modern Language', 'Home Tool Markup Language', 'Hyperlinks and Text Markup Language', 0, 'HTML là ngôn ngữ đánh dấu siêu văn bản.'),
('44444444-4444-4444-4444-444444444402', '33333333-3333-3333-3333-333333333331', 'CSS Box Model gồm những phần nào theo thứ tự từ trong ra ngoài?', 'Margin > Border > Padding > Content', 'Content > Padding > Border > Margin', 'Content > Margin > Border > Padding', 'Padding > Content > Border > Margin', 1, 'CSS Box Model: Content, Padding, Border, Margin.'),
('44444444-4444-4444-4444-444444444403', '33333333-3333-3333-3333-333333333331', 'JavaScript là ngôn ngữ lập trình loại gì?', 'Strongly typed, compiled', 'Weakly typed, interpreted', 'Strongly typed, interpreted', 'Weakly typed, compiled', 1, 'JavaScript là ngôn ngữ thông dịch và linh hoạt kiểu dữ liệu.'),
('44444444-4444-4444-4444-444444444404', '33333333-3333-3333-3333-333333333331', 'Trong React, hook nào dùng để quản lý side effects?', 'useState', 'useContext', 'useEffect', 'useReducer', 2, 'useEffect dùng để gọi API, thao tác side effect sau render.'),
('44444444-4444-4444-4444-444444444405', '33333333-3333-3333-3333-333333333331', 'HTTP status code 404 có nghĩa là gì?', 'Server Error', 'Not Found', 'Unauthorized', 'Forbidden', 1, '404 nghĩa là không tìm thấy tài nguyên.'),
('44444444-4444-4444-4444-444444444406', '33333333-3333-3333-3333-333333333332', 'Khóa chính trong cơ sở dữ liệu quan hệ dùng để làm gì?', 'Tăng kích thước bảng', 'Định danh duy nhất mỗi bản ghi', 'Lưu dữ liệu ảnh', 'Xóa dữ liệu tự động', 1, 'Primary key định danh duy nhất mỗi dòng dữ liệu.'),
('44444444-4444-4444-4444-444444444407', '33333333-3333-3333-3333-333333333332', 'Câu lệnh SQL nào dùng để lấy dữ liệu từ bảng?', 'INSERT', 'UPDATE', 'SELECT', 'DELETE', 2, 'SELECT dùng để truy vấn dữ liệu.'),
('44444444-4444-4444-4444-444444444408', '33333333-3333-3333-3333-333333333332', 'JOIN dùng để làm gì?', 'Nối dữ liệu từ nhiều bảng', 'Xóa bảng', 'Tạo tài khoản', 'Sao lưu database', 0, 'JOIN kết hợp dữ liệu giữa các bảng có quan hệ.'),
('44444444-4444-4444-4444-444444444409', '33333333-3333-3333-3333-333333333332', 'Dạng chuẩn 1NF yêu cầu điều gì?', 'Có dữ liệu lặp nhóm', 'Mỗi ô chứa giá trị nguyên tử', 'Không có khóa chính', 'Không được dùng khóa ngoại', 1, '1NF yêu cầu giá trị trong mỗi ô là nguyên tử.'),
('44444444-4444-4444-4444-444444444410', '33333333-3333-3333-3333-333333333332', 'Foreign key dùng để thể hiện điều gì?', 'Quan hệ giữa các bảng', 'Màu giao diện', 'Mật khẩu người dùng', 'Kiểu dữ liệu ảnh', 0, 'Khóa ngoại liên kết bản ghi giữa các bảng.'),
('44444444-4444-4444-4444-444444444411', '33333333-3333-3333-3333-333333333334', 'Trong Java, từ khóa nào dùng để khai báo lớp trừu tượng?', 'interface', 'abstract', 'virtual', 'override', 1, 'abstract dùng để khai báo lớp hoặc phương thức trừu tượng.'),
('44444444-4444-4444-4444-444444444412', '33333333-3333-3333-3333-333333333334', 'Tính đa hình cho phép điều gì?', 'Ẩn dữ liệu nội bộ', 'Một phương thức có hành vi khác nhau theo đối tượng', 'Kế thừa từ nhiều lớp cha', 'Tạo nhiều constructor', 1, 'Polymorphism cho phép cùng một lời gọi có nhiều cách thực thi.'),
('44444444-4444-4444-4444-444444444413', '33333333-3333-3333-3333-333333333334', 'Exception Handling trong Java sử dụng khối lệnh nào?', 'if-else', 'try-catch-finally', 'switch-case', 'while-do', 1, 'try-catch-finally dùng để xử lý ngoại lệ.');

INSERT INTO exam_sessions (id, user_id, exam_id, started_at, expires_at, submitted_at, status) VALUES
('55555555-5555-5555-5555-555555555551', '22222222-2222-2222-2222-222222222221', '33333333-3333-3333-3333-333333333331', '2025-03-10 08:00:00', '2025-03-10 09:00:00', '2025-03-10 08:55:00', 'completed'),
('55555555-5555-5555-5555-555555555552', '22222222-2222-2222-2222-222222222222', '33333333-3333-3333-3333-333333333331', '2025-03-10 08:00:00', '2025-03-10 09:00:00', '2025-03-10 08:48:00', 'completed'),
('55555555-5555-5555-5555-555555555553', '22222222-2222-2222-2222-222222222225', '33333333-3333-3333-3333-333333333334', '2025-02-20 08:00:00', '2025-02-20 09:00:00', '2025-02-20 08:40:00', 'completed');

INSERT INTO exam_results (id, session_id, user_id, exam_id, score, correct_answers, total_questions, completion_time, submitted_at, status) VALUES
('66666666-6666-6666-6666-666666666661', '55555555-5555-5555-5555-555555555551', '22222222-2222-2222-2222-222222222221', '33333333-3333-3333-3333-333333333331', 8.00, 4, 5, 55, '2025-03-10 08:55:00', 'completed'),
('66666666-6666-6666-6666-666666666662', '55555555-5555-5555-5555-555555555552', '22222222-2222-2222-2222-222222222222', '33333333-3333-3333-3333-333333333331', 10.00, 5, 5, 48, '2025-03-10 08:48:00', 'completed'),
('66666666-6666-6666-6666-666666666663', '55555555-5555-5555-5555-555555555553', '22222222-2222-2222-2222-222222222225', '33333333-3333-3333-3333-333333333334', 6.67, 2, 3, 40, '2025-02-20 08:40:00', 'completed');
