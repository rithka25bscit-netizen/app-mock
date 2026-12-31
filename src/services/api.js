const API_BASE = "http://localhost:4000/api";

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "API request failed");
  return data;
}

export const MelivaAPI = {
  register: (payload) => request("/auth/register", { method: "POST", body: JSON.stringify(payload) }),
  login: (payload) => request("/auth/login", { method: "POST", body: JSON.stringify(payload) }),
  getMeals: () => request("/meals"),
  postMeal: (payload) => request("/meals", { method: "POST", body: JSON.stringify(payload) }),
  getRequests: () => request("/requests"),
  createRequest: (payload) => request("/requests", { method: "POST", body: JSON.stringify(payload) }),
  updateRequestStatus: (id, status) => request(`/requests/${id}`, { method: "PATCH", body: JSON.stringify({ status }) }),
  getNotifications: () => request("/notifications")
};
