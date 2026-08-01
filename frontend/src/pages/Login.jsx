import { useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

function Login() {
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

    console.log("Submit clicked");
    console.log("Form Data:", form);

    try {
      const res = await API.post("/auth/login", form);

      console.log("Full Response:", res);
      console.log("Response Data:", res.data);
      console.log("User:", res.data.user);

      localStorage.setItem("user", JSON.stringify(res.data.user));

      console.log(
        "Saved in localStorage:",
        localStorage.getItem("user")
      );

      alert(res.data.message);

      window.location.href = "http://localhost:3001";
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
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
        />

        <br />
        <br />

        <button type="submit">Login</button>
      </form>

      <br />

      <p>
        Don't have an account?{" "}
        <Link to="/register">Register</Link>
      </p>
    </div>
  );
}

export default Login;