const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function getToken() {
  return localStorage.getItem("token") || localStorage.getItem("adminToken") || "";
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers || {});
  headers.set("Content-Type", "application/json");

  const token = getToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok || payload?.success === false) {
    throw new Error(payload?.message || "Có lỗi xảy ra khi gọi API");
  }

  return payload?.data as T;
}

export const api = {
  auth: {
    login: (data: { identifier?: string; email?: string; studentId?: string; password: string }) =>
      request<{ token: string; user: unknown }>("/auth/login", { method: "POST", body: JSON.stringify(data) }),
    adminLogin: (data: { identifier?: string; email?: string; username?: string; password: string }) =>
      request<{ token: string; user: unknown }>("/auth/admin/login", { method: "POST", body: JSON.stringify(data) }),
    me: () => request("/auth/me"),
  },

  exams: {
    list: () => request("/exams"),
    available: () => request("/exams/available"),
    detail: (id: string) => request(`/exams/${id}`),
    create: (data: unknown) => request("/exams", { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: unknown) => request(`/exams/${id}`, { method: "PUT", body: JSON.stringify(data) }),
    remove: (id: string) => request(`/exams/${id}`, { method: "DELETE" }),
    start: (id: string) => request(`/exams/${id}/start`, { method: "POST" }),
  },

  questions: {
    byExam: (examId: string) => request(`/questions/exam/${examId}`),
    create: (examId: string, data: unknown) => request(`/questions/exam/${examId}`, { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: unknown) => request(`/questions/${id}`, { method: "PUT", body: JSON.stringify(data) }),
    remove: (id: string) => request(`/questions/${id}`, { method: "DELETE" }),
  },

  results: {
    submit: (data: { sessionId: string; answers: Array<{ questionId: string; selectedAnswer: number | null }>; completionTime: number }) =>
      request("/results/submit", { method: "POST", body: JSON.stringify(data) }),
    me: () => request("/results/me"),
    list: () => request("/results"),
    detail: (id: string) => request(`/results/${id}`),
    byUser: (userId: string) => request(`/results/users/${userId}`),
  },

  users: {
    list: () => request("/users"),
    create: (data: unknown) => request("/users", { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: unknown) => request(`/users/${id}`, { method: "PUT", body: JSON.stringify(data) }),
    remove: (id: string) => request(`/users/${id}`, { method: "DELETE" }),
  },

  stats: {
    overview: () => request("/stats/overview"),
    monthly: () => request("/stats/monthly"),
  },
};
