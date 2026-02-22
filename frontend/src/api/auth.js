import apiClient from "./client";

export const authApi = {
  register: async (data) => {
    // Split name properly - ensure lastName is never empty
    const trimmedName = (data.name || "").trim();
    if (!trimmedName) {
      throw new Error("Name is required");
    }
    
    const nameParts = trimmedName.split(/\s+/).filter(part => part.length > 0);
    const firstName = nameParts[0] || "User";
    const lastName = nameParts.slice(1).join(" ") || "User"; // Use "User" as fallback if no last name
    
    // Validate email
    const email = (data.email || "").trim();
    if (!email) {
      throw new Error("Email is required");
    }
    
    // Validate password
    const password = data.password || "";
    if (!password || password.length < 8) {
      throw new Error("Password must be at least 8 characters");
    }
    if (password.length > 72) {
      throw new Error("Password must be less than 72 characters");
    }
    
    const payload = {
      email: email.toLowerCase(),
      password: password,
      firstName: firstName,
      lastName: lastName,
    };
    
    console.log("Sending registration request:", {
      email: payload.email,
      firstName: payload.firstName,
      lastName: payload.lastName,
      passwordLength: payload.password.length,
    });
    
    const res = await apiClient.post("/auth/register", payload);
    return res.data;
  },

  login: async (email, password) => {
    const res = await apiClient.post("/auth/login", { email, password });
    // Backend returns TokenResponse, map to expected format
    return {
      accessToken: res.data.accessToken,
      refreshToken: res.data.refreshToken,
      user: null, // Backend doesn't return user in login, can be extracted from token
    };
  },

  logout: async () => {
    // Check both storage locations for refresh token
    const refreshToken = localStorage.getItem("refreshToken") || sessionStorage.getItem("refreshToken");
    if (refreshToken) {
      try {
        await apiClient.post("/auth/logout", { refreshToken });
      } catch (_) {}
    }
    // Clear all tokens from both storage locations
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("role");
    localStorage.removeItem("user");
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("refreshToken");
  },

  validate: async (token) => {
    const res = await apiClient.get("/auth/validate", { params: { token } });
    return res.data;
  },

  googleAuth: async (googleUser) => {
    const googleAuthData = {
      email: googleUser.email,
      firstName: googleUser.given_name || googleUser.name?.split(" ")[0] || "User",
      lastName: googleUser.family_name || googleUser.name?.split(" ").slice(1).join(" ") || "",
      googleId: googleUser.id,
      picture: googleUser.picture,
    };

    // Try to login first, if user exists
    try {
      const res = await apiClient.post("/auth/google", googleAuthData);
      // Backend returns TokenResponse with accessToken and refreshToken
      return {
        accessToken: res.data.accessToken,
        refreshToken: res.data.refreshToken,
        role: "USER", // Default role, can be extracted from token if needed
      };
    } catch (err) {
      // If login fails (404 or 401), try to register
      if (err.response?.status === 404 || err.response?.status === 401) {
        const registerRes = await apiClient.post("/auth/google/register", googleAuthData);
        return {
          accessToken: registerRes.data.accessToken,
          refreshToken: registerRes.data.refreshToken,
          role: "USER",
        };
      }
      throw err;
    }
  },
};

function parseJwtPayload(token) {
  try {
    const base64 = token.split(".")[1];
    const json = atob(base64);
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function getRoleFromToken(token) {
  const payload = parseJwtPayload(token);
  if (!payload?.roles) return "USER";
  const roles = typeof payload.roles === "string"
    ? payload.roles.split(",")
    : Array.isArray(payload.roles)
    ? payload.roles
    : [];
  return roles.includes("ADMIN") ? "ADMIN" : roles[0] || "USER";
}
