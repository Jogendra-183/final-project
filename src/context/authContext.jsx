// src/contexts/authContext.jsx
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import apiService from "../services/apiService.js";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // User and Authentication State
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem("user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(() => localStorage.getItem("token") || "");
  const [userRole, setUserRole] = useState(
    () => localStorage.getItem("userRole") || ""
  );

  // OTP Authentication State
  const [otpEmail, setOtpEmail] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [otpAttempts, setOtpAttempts] = useState(0);
  const [otpExpiry, setOtpExpiry] = useState(null);

  // UI State
  const [isLoading, setIsLoading] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authSuccess, setAuthSuccess] = useState("");

  // Persist user to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  // Persist token to localStorage
  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
  }, [token]);

  // Persist user role to localStorage
  useEffect(() => {
    if (userRole) {
      localStorage.setItem("userRole", userRole);
    } else {
      localStorage.removeItem("userRole");
    }
  }, [userRole]);

  // Check OTP expiry
  useEffect(() => {
    if (otpExpiry) {
      const interval = setInterval(() => {
        const now = new Date().getTime();
        if (now > otpExpiry) {
          setGeneratedOtp("");
          setOtpExpiry(null);
          setAuthError("OTP has expired. Please request a new one.");
        }
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [otpExpiry]);

  // ============================================
  // OTP Functions
  // ============================================

  const sendOTP = async (email) => {
    setIsLoading(true);
    setAuthError("");
    setAuthSuccess("");

    try {
      // Validate email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        throw new Error("Please enter a valid email address");
      }

      // Generate OTP (6-digit random number)
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(otp);
      setOtpEmail(email);
      setOtpAttempts(0);

      // Set OTP expiry to 5 minutes from now
      const expiryTime = new Date().getTime() + 5 * 60 * 1000;
      setOtpExpiry(expiryTime);

      // In production, send OTP via email through backend
      console.log(`OTP sent to ${email}: ${otp}`);

      // For demo, you can also call backend:
      // await apiService.post("/send-otp", { email });

      setAuthSuccess(`OTP sent to ${email}`);
      return true;
    } catch (err) {
      const errorMsg =
        err.response?.data?.message ||
        err.message ||
        "Failed to send OTP. Please try again.";
      setAuthError(errorMsg);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const verifyOTP = async (otpInput) => {
    setIsLoading(true);
    setAuthError("");

    try {
      // Check if OTP is expired
      if (!otpExpiry || new Date().getTime() > otpExpiry) {
        throw new Error("OTP has expired. Please request a new one.");
      }

      // Check attempt limit
      if (otpAttempts >= 3) {
        throw new Error(
          "Maximum OTP attempts reached. Please request a new OTP."
        );
      }

      // Verify OTP
      if (otpInput !== generatedOtp) {
        setOtpAttempts((prev) => prev + 1);
        throw new Error(
          `Invalid OTP. ${3 - otpAttempts} attempts remaining`
        );
      }

      // OTP verified successfully
      setOtpVerified(true);
      setAuthSuccess("Email verified successfully!");
      return true;
    } catch (err) {
      const errorMsg =
        err.response?.data?.message || err.message || "OTP verification failed";
      setAuthError(errorMsg);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const resendOTP = async () => {
    if (!otpEmail) {
      setAuthError("No email found. Please start over.");
      return false;
    }

    return await sendOTP(otpEmail);
  };

  // ============================================
  // Traditional Login/Signup Functions
  // ============================================

  const login = async (userData, role) => {
    setIsLoading(true);
    setAuthError("");
    setAuthSuccess("");

    try {
      // If OTP flow was used, validate OTP verification first
      if (userData.email === otpEmail && !otpVerified) {
        throw new Error("Please verify your email with OTP first");
      }

      // Set user data
      setUser(userData);
      setUserRole(role);

      // Generate mock token (in production, get from backend)
      const mockToken = `token_${userData.email}_${Date.now()}`;
      setToken(mockToken);

      // Clear OTP state after successful login
      setOtpVerified(false);
      setGeneratedOtp("");
      setOtpEmail("");
      setOtpExpiry(null);
      setOtpAttempts(0);

      setAuthSuccess("Login successful!");
      return userData;
    } catch (err) {
      const errorMsg =
        err.response?.data?.message || err.message || "Login failed";
      setAuthError(errorMsg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (fullName, email, password, role) => {
    setIsLoading(true);
    setAuthError("");
    setAuthSuccess("");

    try {
      // Validate inputs
      if (!fullName.trim()) throw new Error("Full name is required");
      if (!email.trim()) throw new Error("Email is required");
      if (password.length < 6) throw new Error("Password must be at least 6 characters");
      if (!role) throw new Error("Please select a role");

      // Create user object
      const userData = {
        name: fullName.split(" ")[0],
        email,
        role,
        fullName,
      };

      // Set user data
      setUser(userData);
      setUserRole(role);

      // Generate mock token
      const mockToken = `token_${email}_${Date.now()}`;
      setToken(mockToken);

      // Clear OTP state
      setOtpVerified(false);
      setGeneratedOtp("");
      setOtpEmail("");
      setOtpExpiry(null);
      setOtpAttempts(0);

      setAuthSuccess("Account created successfully!");
      return userData;
    } catch (err) {
      const errorMsg =
        err.response?.data?.message || err.message || "Signup failed";
      setAuthError(errorMsg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken("");
    setUserRole("");
    setOtpVerified(false);
    setGeneratedOtp("");
    setOtpEmail("");
    setOtpExpiry(null);
    setOtpAttempts(0);
    setAuthError("");
    setAuthSuccess("");
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
  };

  // ============================================
  // Context Value
  // ============================================

  const value = useMemo(
    () => ({
      // User & Auth State
      user,
      token,
      userRole,
      isAuthenticated: !!user && !!token,
      isLoading,
      authError,
      authSuccess,

      // OTP State
      otpEmail,
      otpVerified,
      otpAttempts,
      otpExpiry,

      // Auth Methods
      login,
      signup,
      logout,

      // OTP Methods
      sendOTP,
      verifyOTP,
      resendOTP,

      // Utilities
      clearErrors: () => setAuthError(""),
      clearSuccess: () => setAuthSuccess(""),
    }),
    [user, token, userRole, isLoading, authError, authSuccess, otpEmail, otpVerified, otpAttempts, otpExpiry]
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
};

export default AuthContext;
