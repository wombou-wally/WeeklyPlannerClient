import { useState } from "react";
import { Link } from "react-router-dom";
import { Login, Me, Register, type user } from "../assets/api";

interface RegisterPageProps {
  onSuccess: (user: user) => void;
}

function RegisterPage({ onSuccess }: RegisterPageProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await Register({ firstName, lastName, email, password });
      // Register does not log you in, so sign in right after (cookie login).
      await Login(email, password);
      const me = await Me();
      if (me) {
        onSuccess(me);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-blue-200 p-8 rounded-lg shadow max-w-md w-full">
        <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
          <h1 className="text-2xl font-bold mb-6 text-center">Register</h1>

          <input
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="First name"
            className="rounded-2xl w-full p-2 border"
            type="text"
            id="firstName"
            required
          />
          <input
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Last name"
            className="rounded-2xl w-full p-2 border"
            type="text"
            id="lastName"
            required
          />
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="rounded-2xl w-full p-2 border"
            type="email"
            id="email"
            required
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="rounded-2xl w-full p-2 border"
            type="password"
            id="password"
            required
          />
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button
            className="w-full bg-amber-400 rounded-2xl p-2 disabled:opacity-50"
            disabled={submitting}
          >
            {submitting ? "Creating account..." : "Register"}
          </button>
          <p className="text-sm text-center">
            Already have an account?{" "}
            <Link to="/login" className="underline hover:text-blue-600">
              Log in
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

export default RegisterPage;
