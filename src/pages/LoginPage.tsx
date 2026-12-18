import { useState } from "react";
import { Link } from "react-router-dom";
import { Login, Me, type user } from "../assets/api";

interface LoginPageProps {
  onSuccess: (user: user) => void;
}

function LoginPage({ onSuccess }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      await Login(email, password);
      const me = await Me();
      if (me) {
        onSuccess(me);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-blue-200 p-8 rounded-lg shadow max-w-md w-full">
        <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
          <h1 className="text-2xl font-bold mb-6 text-center">Login</h1>

          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="rounded-2xl w-full p-2 border "
            type="email"
            id="email"
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="rounded-2xl w-full p-2 border "
            type="password"
            id="password"
          />
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <div className="flex justify-between items-center">
            <label className="flex items-center gap-2">
              <input type="checkbox" />
              Remember Me
            </label>
            <a className="text-sm underline hover:text-blue-600 cursor-pointer">
              Fogot password?
            </a>
          </div>
          <button className="w-full bg-amber-400 rounded-2xl p-2">Login</button>
          <p className="text-sm text-center">
            Don't have an account?{" "}
            <Link to="/register" className="underline hover:text-blue-600">
              Register
            </Link>
          </p>
        </form>
        <button
          type="button"
          className="w-full mt-4 bg-white rounded-2xl p-2 border"
          onClick={() => {
            window.location.href = "https://localhost:7108/api/auth/google-login";
          }}
        >
          Continue with Google
        </button>
        <button
          type="button"
          className="w-full mt-2 bg-white rounded-2xl p-2 border"
          onClick={() => {
            window.location.href = "https://localhost:7108/api/auth/github-login";
          }}
        >
          Continue with GitHub
        </button>
      </div>
    </div>
  );
}

export default LoginPage;
