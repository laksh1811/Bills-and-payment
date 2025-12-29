import React, { useState } from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "./firebase";
import { useNavigate } from "react-router-dom";
import { createClient } from "next-sanity";

export const client = createClient({
  projectId: "3kc1pgyc",
  token:
    "skr2f1ce22GUapOOr95kky5XwpO4m5W1mycPaVw6Ss1y5tK3npD3mPqVxnkKLXubw4B7yeQkh1e3H50A8zxXI7dLsLvF1xQVyjtRHCwfBpwki2o0i0ArPdwCAHKMY9iN6pzoAT9Vlb9Z0Acvd0mAJfDX3TrRWrhU0824F0aZjjtvhFeIikgK",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
});

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const demoEmail = "admin@gmail.com";
    const demoPassword = "123456";

    if (email === demoEmail && password === demoPassword) {
      navigate("/dashboard");
    } else {
      setError("Invalid email or password");
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      console.log(result.user);
      await client.createIfNotExists({
        _id: result.user.uid, // deterministic ID

        _type: "users",
        name: result.user.displayName,
        email: result.user.email,
      });
      localStorage.setItem("userId", result.user.uid);
      navigate("./bills");
    } catch (error) {
      console.error(error);
      // alert(error.message);
    }
  };
  return (
    <div
      className="min-h-screen flex items-center justify-center
      bg-gradient-to-br  bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/rupee.avif')" }}
    >
      <div
        className="relative bg-base-100/20 backdrop-blur-xl
        border border-black/30
        p-10 rounded-3xl shadow-2xl
        w-[380px] text-center
        transition-transform duration-300
        hover:scale-105"
      >
        {/* <h1 className="text-3xl font-extrabold text-white mb-5">
          Create Account
        </h1> */}

        {/* login button */}
        {/* google login */}
        <button
          onClick={handleGoogleLogin}
          className="btn btn-wide bg-white text-black border-[#e5e5e5]"
        >
          <svg
            aria-label="Google logo"
            width="16"
            height="16"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
          >
            <g>
              <path d="m0 0H512V512H0" fill="#fff"></path>
              <path
                fill="#34a853"
                d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
              ></path>
              <path
                fill="#4285f4"
                d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
              ></path>
              <path
                fill="#fbbc02"
                d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
              ></path>
              <path
                fill="#ea4335"
                d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
              ></path>
            </g>
          </svg>
          Login with Google
        </button>

        <p className="mt-6 text-sm text-white/70">Secure • Fast • Trusted</p>
      </div>
    </div>
  );
}
export default Login;
