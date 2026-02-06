const API_URL = "http://localhost:5176/api";

export const apiFetch = async (endpoint: string, options: RequestInit = {}) => {

  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: token ? `Bearer ${token}` : "",
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`Erreur API ${response.status}`);
  }

  return response.json();
};
