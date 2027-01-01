const API = "http://localhost:3000";

let accessToken = null;

export function clearAccessToken() {
  accessToken = null;
}

async function request(path, options = {}, retried = false) {
  const headers = { ...(options.headers || {}) };
  if (options.body) headers["Content-Type"] = "application/json";
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;

  const res = await fetch(API + path, {
    ...options,
    headers,
    credentials: "include",
  });

  const skipRefresh = path === "/users/login" || path === "/users/refresh";
  if (res.status === 401 && !retried && !skipRefresh) {
    const refreshed = await request("/users/refresh", { method: "POST" }, true);
    if (refreshed.ok) return request(path, options, true);
  }

  const data = await res.json().catch(() => null);
  if (res.ok && data?.accessToken) accessToken = data.accessToken;
  if (path === "/users/logout") accessToken = null;
  return { ok: res.ok, status: res.status, data };
}

export function login(email, password) {
  return request("/users/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export function register(email, password, phone, firstName, lastName) {
  return request("/users", {
    method: "POST",
    body: JSON.stringify({ email, password, phone, firstName, lastName }),
  });
}

export function logout() {
  return request("/users/logout", { method: "POST" });
}

export function me() {
  return request("/users/me");
}

export function getSchedule() {
  return request("/schedule");
}
