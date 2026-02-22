import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const FacebookCallback = () => {
  const navigate = useNavigate();
  const hasRun = useRef(false);
  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;
    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");
    const error = params.get("error");
    const errorDescription = params.get("error_description");

    if (error) {
      console.error("Facebook Login Error:", errorDescription);
      navigate("/login");
      return;
    }

    if (!code) {
      navigate("/login");
      return;
    }

    fetch("http://localhost:8080/auth/facebook", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ code }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Facebook auth failed");
        return res.json();
      })
      .then((data) => {
        localStorage.setItem("token", data.token);
        navigate("/");
      })
      .catch((err) => {
        console.error(err);
        navigate("/login");
      });
  }, [navigate]);
  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-lg font-medium text-gray-700">
        Signing you in with Facebook...
      </p>
    </div>
  );
};

export default FacebookCallback;
