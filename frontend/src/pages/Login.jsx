import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/api";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Login data:", form);

    try {
      const res = await api.post("/auth/login", form);

      console.log("Login response:", res.data);

      localStorage.setItem("token", res.data.access_token);
      localStorage.setItem("username", res.data.username);

      alert("Login Successful");

      navigate("/dashboard");
    } catch (err) {
      console.error("LOGIN ERROR:", err);

      if (err.response) {
        console.error("Status:", err.response.status);
        console.error("Response:", err.response.data);

        alert(
          `Login failed: ${
            err.response.data?.detail || "Invalid credentials"
          }`
        );
      } else {
        console.error("No response received:", err.request);
        alert("Cannot connect to backend.");
      }
    }
  };

  return (
    <div
      style={{
        width: "350px",
        margin: "100px auto",
        padding: "30px",
        border: "1px solid #ddd",
        borderRadius: "10px",
      }}
    >
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          style={{
            width: "100%",
            padding: "10px",
          }}
        />

        <br />
        <br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
          style={{
            width: "100%",
            padding: "10px",
          }}
        />

        <br />
        <br />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
          }}
        >
          Login
        </button>
      </form>

      <br />

      <Link to="/register">Create New Account</Link>
    </div>
  );
};

export default Login;