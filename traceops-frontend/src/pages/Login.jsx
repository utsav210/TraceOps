import React, { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = (event) => {
    event.preventDefault();

    // Basic validation
    if (!email || !password) {
      toast.error("Please enter email and password");
      return;
    }

    // Simulate login success
    toast.success("Logged in successfully!");
    navigate("/dashboard");
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col shadow-2xl p-2 items-center w-[90%] sm:max-w-96 m-auto mt-20 gap-4 text-gray-800"
    >
      <h2 className="text-3xl mb-3 font-bold mt-4">Login</h2>

      <input
        type="email"
        placeholder="Email"
        className="w-full px-3 py-2 border border-gray-800"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full px-3 py-2 border border-gray-800"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button className="bg-black text-white px-8 py-2 mt-4">Sign In</button>
      <span className="text-sm">Sign up</span>
    </form>
  );
};

export default Login;
