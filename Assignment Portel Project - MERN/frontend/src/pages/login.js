import React, { useState, useContext, useEffect } from "react";
import { AuthContext } from "../context/auth-context";
import api from "../api/api";
import { useNavigate } from "react-router-dom";
import { TextField, Button } from "@mui/material";
import Validator from "../utils/validator";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isValid, setIsValid] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const emailValidator = new Validator(email);
    const passwordValidator = new Validator(password);

    const isEmailValid = emailValidator.email();
    const isPasswordValid = passwordValidator.password();

    setIsValid(isEmailValid && isPasswordValid);
  }, [email, password]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", { email, password });
      login(res.data);
      res.data.role === "teacher"
        ? navigate("/teacher-dashboard")
        : navigate("/student-dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form className="bg-white p-8 rounded shadow-md w-96" onSubmit={handleSubmit}>
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

        {error && <div className="text-red-500 mb-4">{error}</div>}

        <TextField
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          fullWidth
          margin="normal"
          error={email && !new Validator(email).email()}
          helperText={email && !new Validator(email).email() ? "Invalid email" : ""}
        />

        <TextField
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          fullWidth
          margin="normal"
          error={password && !new Validator(password).password()}
          helperText={password && !new Validator(password).password()
            ? "Password must be 8+ chars, include uppercase, lowercase, number & special char"
            : ""}
        />

        <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }} disabled={!isValid}>
          Login
        </Button>
      </form>
    </div>
  );
}
