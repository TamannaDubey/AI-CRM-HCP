import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/api";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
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

    console.log("Register data:", form);

    try {
      const res = await api.post("/auth/register", form);

      console.log("Register response:", res.data);

      alert("Registration Successful");

      navigate("/login");
    } catch (err) {
      console.error("REGISTER ERROR:", err);

      if (err.response) {
        console.error("Status:", err.response.status);
        console.error("Response:", err.response.data);

        alert(
          `Registration failed: ${
            err.response.data?.detail || "Server error"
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
      <h2>Create Account</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "10px" }}
        />

        <br />
        <br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "10px" }}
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
          style={{ width: "100%", padding: "10px" }}
        />

        <br />
        <br />

        <button type="submit">Register</button>
      </form>

      <br />

      Already have an account?{" "}
      <Link to="/login">Login</Link>
    </div>
  );
};

export default Register;