import { createBrowserRouter, redirect } from "react-router";
import { Login } from "./pages/Login";
import { Dashboard } from "./pages/Dashboard";
import { ExamList } from "./pages/ExamList";
import { TakeExam } from "./pages/TakeExam";
import { ExamResult } from "./pages/ExamResult";
import { Layout } from "./components/Layout";
import { AdminLogin } from "./pages/admin/AdminLogin";
import { AdminLayout } from "./components/AdminLayout";
import { AdminDashboard } from "./pages/admin/AdminDashboard";
import { AdminExams } from "./pages/admin/AdminExams";
import { AdminUsers } from "./pages/admin/AdminUsers";
import { AdminExamEditor } from "./pages/admin/AdminExamEditor";
import { AdminStats } from "./pages/admin/AdminStats";
import { AdminStudentResults } from "./pages/admin/AdminStudentResults";
import { BackendDocs } from "./pages/admin/BackendDocs";
import { ProjectSummary } from "./pages/admin/ProjectSummary";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/admin/login",
    Component: AdminLogin,
  },
  {
    path: "/admin",
    Component: AdminLayout,
    loader: () => {
      const admin = localStorage.getItem("admin");
      if (!admin) return redirect("/admin/login");
      return null;
    },
    children: [
      { index: true, Component: AdminDashboard },
      { path: "exams", Component: AdminExams },
      { path: "exams/create", Component: AdminExamEditor },
      { path: "exams/:examId/edit", Component: AdminExamEditor },
      { path: "users", Component: AdminUsers },
      { path: "stats", Component: AdminStats },
      { path: "student-results", Component: AdminStudentResults },
      { path: "backend-docs", Component: BackendDocs },
      { path: "summary", Component: ProjectSummary },
    ],
  },
  {
    path: "/",
    Component: Layout,
    loader: () => {
      const user = localStorage.getItem("user");
      if (!user) return redirect("/login");
      return null;
    },
    children: [
      { index: true, Component: Dashboard },
      { path: "exams", Component: ExamList },
      { path: "exams/:id/take", Component: TakeExam },
      { path: "exams/:id/result", Component: ExamResult },
    ],
  },
]);