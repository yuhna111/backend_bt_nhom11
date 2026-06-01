export type ExamStatus = "active" | "upcoming" | "ended";
export type UserStatus = "active" | "inactive";
export type ExamType = "practice" | "midterm" | "final";
export type AccessType = "free" | "scheduled";

export interface ExamQuestion {
  id: string;
  text: string;
  options: [string, string, string, string];
  correctAnswer: 0 | 1 | 2 | 3;
  explanation?: string;
}

export interface Exam {
  id: string;
  name: string;
  subject: string;
  description?: string;
  examType: ExamType;
  accessType: AccessType;
  duration: number;
  questionCount: number;
  startDate: string;
  endDate: string;
  status: ExamStatus;
  participants: number;
  avgScore: number;
  completionRate: number;
}

export interface Student {
  id: string;
  name: string;
  studentId: string;
  email: string;
  faculty: string;
  class: string;
  status: UserStatus;
  examsCompleted: number;
  avgScore: number;
}

export interface ExamResultRecord {
  id: string;
  studentId: string;
  examId: string;
  score: number;
  correctAnswers: number;
  totalQuestions: number;
  completionTime: number;
  submittedAt: string;
  status: "completed" | "timeout";
}

export const mockExams: Exam[] = [
  {
    id: "1",
    name: "Kiểm tra giữa kỳ - Lập trình Web",
    subject: "Lập trình Web",
    description: "Kiểm tra kiến thức HTML, CSS, JavaScript và các framework front-end cơ bản.",
    examType: "midterm",
    accessType: "scheduled",
    duration: 60,
    questionCount: 40,
    startDate: "2025-03-10",
    endDate: "2025-03-10",
    status: "ended",
    participants: 120,
    avgScore: 7.5,
    completionRate: 92,
  },
  {
    id: "2",
    name: "Thi cuối kỳ - Cơ sở dữ liệu",
    subject: "Cơ sở dữ liệu",
    description: "Kiểm tra toàn diện về SQL, thiết kế CSDL quan hệ, tối ưu hóa truy vấn.",
    examType: "final",
    accessType: "scheduled",
    duration: 90,
    questionCount: 60,
    startDate: "2025-03-15",
    endDate: "2025-03-15",
    status: "active",
    participants: 85,
    avgScore: 6.8,
    completionRate: 78,
  },
  {
    id: "3",
    name: "Kiểm tra cuối kỳ - Mạng máy tính",
    subject: "Mạng máy tính",
    description: "Kiểm tra các giao thức mạng, mô hình OSI, TCP/IP và bảo mật mạng.",
    examType: "final",
    accessType: "scheduled",
    duration: 75,
    questionCount: 50,
    startDate: "2025-04-02",
    endDate: "2025-04-02",
    status: "upcoming",
    participants: 0,
    avgScore: 0,
    completionRate: 0,
  },
  {
    id: "4",
    name: "Giữa kỳ - Lập trình hướng đối tượng",
    subject: "Lập trình Java",
    description: "Kiểm tra OOP với Java: lớp, đối tượng, kế thừa, đa hình, giao diện.",
    examType: "midterm",
    accessType: "scheduled",
    duration: 60,
    questionCount: 45,
    startDate: "2025-02-20",
    endDate: "2025-02-20",
    status: "ended",
    participants: 98,
    avgScore: 7.2,
    completionRate: 89,
  },
  {
    id: "5",
    name: "Cuối kỳ - Toán rời rạc",
    subject: "Toán rời rạc",
    description: "Lý thuyết tập hợp, logic, đồ thị, tổ hợp và các thuật toán rời rạc.",
    examType: "final",
    accessType: "scheduled",
    duration: 90,
    questionCount: 50,
    startDate: "2025-02-28",
    endDate: "2025-02-28",
    status: "ended",
    participants: 145,
    avgScore: 6.5,
    completionRate: 85,
  },
  {
    id: "6",
    name: "Luyện tập - An toàn thông tin",
    subject: "An toàn thông tin",
    description: "Bài tập thực hành về mã hóa, xác thực, các lỗ hổng bảo mật phổ biến.",
    examType: "practice",
    accessType: "free",
    duration: 60,
    questionCount: 40,
    startDate: "2025-04-15",
    endDate: "2025-04-15",
    status: "upcoming",
    participants: 0,
    avgScore: 0,
    completionRate: 0,
  },
];

export const mockStudents: Student[] = [
  { id: "1", name: "Nguyễn Văn An", studentId: "B21DCCN001", email: "anvn@ptit.edu.vn", faculty: "Công nghệ thông tin", class: "D21CQCN01-B", status: "active", examsCompleted: 5, avgScore: 7.8 },
  { id: "2", name: "Trần Thị Bích", studentId: "B21DCCN002", email: "bichtt@ptit.edu.vn", faculty: "Công nghệ thông tin", class: "D21CQCN01-B", status: "active", examsCompleted: 4, avgScore: 8.2 },
  { id: "3", name: "Lê Văn Cường", studentId: "B21DCAT003", email: "cuonglv@ptit.edu.vn", faculty: "Kỹ thuật điện tử", class: "D21CQVT01-B", status: "active", examsCompleted: 3, avgScore: 6.5 },
  { id: "4", name: "Phạm Thị Dung", studentId: "B21DCAT004", email: "dungpt@ptit.edu.vn", faculty: "Quản trị kinh doanh", class: "D21CQQT01-B", status: "inactive", examsCompleted: 1, avgScore: 5.0 },
  { id: "5", name: "Hoàng Văn Đức", studentId: "B21DCCN005", email: "duchv@ptit.edu.vn", faculty: "Công nghệ thông tin", class: "D21CQCN02-B", status: "active", examsCompleted: 5, avgScore: 9.1 },
  { id: "6", name: "Vũ Thị Lan", studentId: "B21DCAT006", email: "lanvt@ptit.edu.vn", faculty: "Kỹ thuật điện tử", class: "D21CQVT02-B", status: "active", examsCompleted: 4, avgScore: 7.3 },
  { id: "7", name: "Đỗ Minh Tuấn", studentId: "B21DCCN007", email: "tuandm@ptit.edu.vn", faculty: "Công nghệ thông tin", class: "D21CQCN01-B", status: "active", examsCompleted: 5, avgScore: 6.9 },
  { id: "8", name: "Ngô Thị Hoa", studentId: "B21DCAT008", email: "hoant@ptit.edu.vn", faculty: "Quản trị kinh doanh", class: "D21CQQT02-B", status: "inactive", examsCompleted: 2, avgScore: 5.5 },
];

export const mockExamResults: ExamResultRecord[] = [
  // Exam 1 - Lập trình Web (ended)
  { id: "r1", studentId: "1", examId: "1", score: 7.5, correctAnswers: 30, totalQuestions: 40, completionTime: 55, submittedAt: "2025-03-10T09:55:00", status: "completed" },
  { id: "r2", studentId: "2", examId: "1", score: 8.5, correctAnswers: 34, totalQuestions: 40, completionTime: 48, submittedAt: "2025-03-10T09:48:00", status: "completed" },
  { id: "r3", studentId: "3", examId: "1", score: 6.5, correctAnswers: 26, totalQuestions: 40, completionTime: 58, submittedAt: "2025-03-10T09:58:00", status: "completed" },
  { id: "r4", studentId: "5", examId: "1", score: 9.5, correctAnswers: 38, totalQuestions: 40, completionTime: 42, submittedAt: "2025-03-10T09:42:00", status: "completed" },
  { id: "r5", studentId: "6", examId: "1", score: 7.0, correctAnswers: 28, totalQuestions: 40, completionTime: 60, submittedAt: "2025-03-10T10:00:00", status: "timeout" },
  { id: "r6", studentId: "7", examId: "1", score: 6.5, correctAnswers: 26, totalQuestions: 40, completionTime: 57, submittedAt: "2025-03-10T09:57:00", status: "completed" },
  // Exam 4 - Lập trình Java (ended)
  { id: "r7", studentId: "1", examId: "4", score: 8.0, correctAnswers: 36, totalQuestions: 45, completionTime: 52, submittedAt: "2025-02-20T09:52:00", status: "completed" },
  { id: "r8", studentId: "2", examId: "4", score: 8.0, correctAnswers: 36, totalQuestions: 45, completionTime: 50, submittedAt: "2025-02-20T09:50:00", status: "completed" },
  { id: "r9", studentId: "4", examId: "4", score: 4.0, correctAnswers: 18, totalQuestions: 45, completionTime: 60, submittedAt: "2025-02-20T10:00:00", status: "timeout" },
  { id: "r10", studentId: "5", examId: "4", score: 9.5, correctAnswers: 43, totalQuestions: 45, completionTime: 40, submittedAt: "2025-02-20T09:40:00", status: "completed" },
  { id: "r11", studentId: "7", examId: "4", score: 6.5, correctAnswers: 29, totalQuestions: 45, completionTime: 58, submittedAt: "2025-02-20T09:58:00", status: "completed" },
  { id: "r12", studentId: "8", examId: "4", score: 5.0, correctAnswers: 23, totalQuestions: 45, completionTime: 60, submittedAt: "2025-02-20T10:00:00", status: "timeout" },
  // Exam 5 - Toán rời rạc (ended)
  { id: "r13", studentId: "1", examId: "5", score: 7.5, correctAnswers: 38, totalQuestions: 50, completionTime: 82, submittedAt: "2025-02-28T10:22:00", status: "completed" },
  { id: "r14", studentId: "2", examId: "5", score: 8.5, correctAnswers: 43, totalQuestions: 50, completionTime: 75, submittedAt: "2025-02-28T10:15:00", status: "completed" },
  { id: "r15", studentId: "3", examId: "5", score: 6.0, correctAnswers: 30, totalQuestions: 50, completionTime: 88, submittedAt: "2025-02-28T10:28:00", status: "completed" },
  { id: "r16", studentId: "4", examId: "5", score: 5.5, correctAnswers: 28, totalQuestions: 50, completionTime: 90, submittedAt: "2025-02-28T10:30:00", status: "timeout" },
  { id: "r17", studentId: "5", examId: "5", score: 9.0, correctAnswers: 45, totalQuestions: 50, completionTime: 60, submittedAt: "2025-02-28T10:00:00", status: "completed" },
  { id: "r18", studentId: "6", examId: "5", score: 7.0, correctAnswers: 35, totalQuestions: 50, completionTime: 85, submittedAt: "2025-02-28T10:25:00", status: "completed" },
  { id: "r19", studentId: "7", examId: "5", score: 7.0, correctAnswers: 35, totalQuestions: 50, completionTime: 80, submittedAt: "2025-02-28T10:20:00", status: "completed" },
  { id: "r20", studentId: "8", examId: "5", score: 6.0, correctAnswers: 30, totalQuestions: 50, completionTime: 88, submittedAt: "2025-02-28T10:28:00", status: "completed" },
];

export const mockExamQuestions: Record<string, ExamQuestion[]> = {
  "1": [
    { id: "q1", text: "HTML là viết tắt của từ gì?", options: ["HyperText Markup Language", "High Technology Modern Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language"], correctAnswer: 0, explanation: "HTML - HyperText Markup Language là ngôn ngữ đánh dấu siêu văn bản, nền tảng của web." },
    { id: "q2", text: "CSS Box Model gồm những phần nào theo thứ tự từ trong ra ngoài?", options: ["Margin > Border > Padding > Content", "Content > Padding > Border > Margin", "Content > Margin > Border > Padding", "Padding > Content > Border > Margin"], correctAnswer: 1, explanation: "CSS Box Model: Content (nội dung) → Padding (khoảng đệm) → Border (viền) → Margin (lề ngoài)." },
    { id: "q3", text: "JavaScript là ngôn ngữ lập trình loại gì?", options: ["Strongly typed, compiled", "Weakly typed, interpreted", "Strongly typed, interpreted", "Weakly typed, compiled"], correctAnswer: 1, explanation: "JavaScript là ngôn ngữ yếu kiểu (weakly typed) và thông dịch (interpreted)." },
    { id: "q4", text: "Phương thức nào trong JavaScript dùng để thêm phần tử vào cuối mảng?", options: ["push()", "pop()", "shift()", "unshift()"], correctAnswer: 0, explanation: "push() thêm phần tử vào cuối mảng và trả về độ dài mới." },
    { id: "q5", text: "React sử dụng khái niệm gì để tăng hiệu năng render?", options: ["Real DOM", "Shadow DOM", "Virtual DOM", "Static DOM"], correctAnswer: 2, explanation: "Virtual DOM là bản sao ảo của DOM thật, giúp React tối ưu việc cập nhật giao diện." },
    { id: "q6", text: "Thuộc tính nào trong Flexbox dùng để căn giữa theo trục chính?", options: ["align-items", "justify-content", "align-content", "flex-direction"], correctAnswer: 1, explanation: "justify-content căn chỉnh các phần tử flex theo trục chính (main axis)." },
    { id: "q7", text: "HTTP status code 404 có nghĩa là gì?", options: ["Server Error", "Not Found", "Unauthorized", "Forbidden"], correctAnswer: 1, explanation: "404 Not Found - server không tìm thấy tài nguyên được yêu cầu." },
    { id: "q8", text: "Trong React, hook nào dùng để quản lý side effects?", options: ["useState", "useContext", "useEffect", "useReducer"], correctAnswer: 2, explanation: "useEffect cho phép thực hiện side effects (gọi API, thay đổi DOM...) sau khi render." },
  ],
  "4": [
    { id: "q1", text: "Trong Java, từ khóa nào dùng để khai báo một lớp trừu tượng?", options: ["interface", "abstract", "virtual", "override"], correctAnswer: 1, explanation: "abstract class là lớp không thể khởi tạo trực tiếp và có thể chứa phương thức trừu tượng." },
    { id: "q2", text: "Tính đa hình (Polymorphism) cho phép điều gì?", options: ["Ẩn dữ liệu nội bộ", "Một phương thức hoạt động khác nhau theo đối tượng", "Kế thừa từ nhiều lớp cha", "Tạo nhiều constructor"], correctAnswer: 1, explanation: "Polymorphism cho phép cùng một phương thức có hành vi khác nhau tùy theo kiểu đối tượng." },
    { id: "q3", text: "Trong Java, interface khác abstract class ở điểm nào?", options: ["Interface có thể có constructor", "Interface chỉ có thể có phương thức trừu tượng (Java < 8)", "Abstract class không thể implement", "Interface có thể có biến instance"], correctAnswer: 1, explanation: "Trước Java 8, interface chỉ chứa phương thức abstract và hằng số static final." },
    { id: "q4", text: "Từ khóa 'super' trong Java dùng để làm gì?", options: ["Gọi constructor/phương thức của lớp cha", "Tạo đối tượng mới", "Kiểm tra kiểu dữ liệu", "Khai báo biến static"], correctAnswer: 0, explanation: "super() gọi constructor lớp cha, super.method() gọi phương thức lớp cha." },
    { id: "q5", text: "Exception Handling trong Java sử dụng khối lệnh nào?", options: ["if-else", "try-catch-finally", "switch-case", "while-do"], correctAnswer: 1, explanation: "try-catch-finally là cú pháp xử lý ngoại lệ: try (thử), catch (bắt lỗi), finally (luôn chạy)." },
    { id: "q6", text: "ArrayList khác Array ở điểm nào trong Java?", options: ["ArrayList cố định kích thước", "Array tự động resize", "ArrayList tự động resize và có nhiều phương thức hỗ trợ", "Array là generic"], correctAnswer: 2, explanation: "ArrayList tự động thay đổi kích thước và cung cấp nhiều phương thức như add, remove, contains..." },
  ],
  "5": [
    { id: "q1", text: "Cho tập A = {1,2,3} và B = {2,3,4}. A ∩ B bằng?", options: ["{1,2,3,4}", "{2,3}", "{1,4}", "{}"], correctAnswer: 1, explanation: "Giao tập A ∩ B là tập gồm các phần tử thuộc cả A lẫn B: {2,3}." },
    { id: "q2", text: "Phát biểu nào là tautology (hằng đúng)?", options: ["p ∧ ¬p", "p ∨ ¬p", "p → q", "p ↔ q"], correctAnswer: 1, explanation: "p ∨ ¬p luôn đúng (p OR NOT p) là tautology, còn p ∧ ¬p là contradiction." },
    { id: "q3", text: "Số quan hệ có thể tạo từ tập A có n phần tử là?", options: ["n²", "2^n", "2^(n²)", "n!"], correctAnswer: 2, explanation: "Tập A×A có n² phần tử, số quan hệ trên A là số tập con của A×A = 2^(n²)." },
    { id: "q4", text: "Đồ thị Euler là đồ thị có?", options: ["Chu trình Hamilton", "Chu trình Euler (qua mỗi cạnh đúng 1 lần)", "Cây khung nhỏ nhất", "Đường đi Hamilton"], correctAnswer: 1, explanation: "Đồ thị Euler có chu trình Euler - đường đi qua mỗi cạnh đúng một lần và trở về đỉnh xuất phát." },
    { id: "q5", text: "Số chỉnh hợp chập k từ n phần tử (A(n,k)) được tính bằng?", options: ["n! / k!", "n! / (n-k)!", "n! / (k! × (n-k)!)", "k! / (n-k)!"], correctAnswer: 1, explanation: "A(n,k) = P(n,k) = n!/(n-k)! - số cách sắp xếp k phần tử từ n phần tử có tính thứ tự." },
    { id: "q6", text: "Nguyên lý Pigeonhole phát biểu rằng?", options: ["n+1 vật vào n hộp thì có ít nhất 1 hộp chứa ≥ 2 vật", "n vật vào n hộp thì mỗi hộp 1 vật", "n-1 vật vào n hộp có hộp trống", "Không có phát biểu đúng"], correctAnswer: 0, explanation: "Nguyên lý Dirichlet/Pigeonhole: nếu n+1 vật được phân vào n hộp, ít nhất 1 hộp chứa ≥ 2 vật." },
  ],
};

export const monthlyStats = [
  { month: "T10/2024", participants: 210, avgScore: 7.1 },
  { month: "T11/2024", participants: 185, avgScore: 6.8 },
  { month: "T12/2024", participants: 240, avgScore: 7.4 },
  { month: "T1/2025", participants: 150, avgScore: 7.0 },
  { month: "T2/2025", participants: 243, avgScore: 6.9 },
  { month: "T3/2025", participants: 205, avgScore: 7.2 },
];
