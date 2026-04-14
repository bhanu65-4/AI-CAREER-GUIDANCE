const API_BASE = "http://localhost:5000/api"; // Adjust port if needed

// Auth functions
export const signup = async (userData) => {
  try {
    const res = await fetch(`${API_BASE}/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
    return await res.json();
  } catch {
    return { message: "Network error" };
  }
};

export const login = async (userData) => {
  try {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
    return await res.json();
  } catch {
    return { message: "Network error" };
  }
};

// Test functions
export const submitInterestTest = async (answers) => {
  try {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_BASE}/test/interest`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify(answers),
    });
    return await res.json();
  } catch {
    return { message: "Network error" };
  }
};

export const submitSkillTest = async (answers) => {
  try {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_BASE}/test/skill`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify(answers),
    });
    return await res.json();
  } catch {
    return { message: "Network error" };
  }
};

// Result functions
export const getResult = async () => {
  try {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_BASE}/result`, {
      headers: {
        "Authorization": `Bearer ${token}`,
      },
    });
    return await res.json();
  } catch {
    return { message: "Network error" };
  }
};

export const updateResourceProgress = async (resourceIndex, done, percentage, relearn) => {
  try {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_BASE}/result/progress`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify({ resourceIndex, done, percentage, relearn }),
    });
    return await res.json();
  } catch {
    return { message: "Network error" };
  }
};