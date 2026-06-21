import React, { useEffect } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import reactLogo from "../assets/react-logo.png";

export const Home = () => {
    const { store, dispatch } = useGlobalReducer();

    const loadMessage = async () => {
        try {
            const backendUrl = import.meta.env.VITE_BACKEND_URL;

            if (!backendUrl) throw new Error("VITE_BACKEND_URL is not defined in .env file");

            const response = await fetch(backendUrl + "/api/hello");
            const data = await response.json();

            if (response.ok) dispatch({ type: "set_hello", payload: data.message });

            return data;
        } catch (error) {
            console.error("Error loading message from backend:", error);
        }
    };

    useEffect(() => {
        loadMessage();
    }, []);

    return (
        <div className="container mt-5 flex-grow-1 d-flex align-items-center justify-content-center">
            <div className="premium-card text-center">
                <span className="premium-tag">Full-Stack Boilerplate</span>
                <h1 className="mb-4 text-white">Hello React + Flask!</h1>
                <div className="my-4">
                    <img
                        src={reactLogo}
                        style={{ width: "80px", animation: "spin 20s linear infinite" }}
                        alt="React Logo"
                    />
                </div>
                <div className="alert border-0 my-4" style={{ backgroundColor: "rgba(99, 102, 241, 0.12)", color: "#a5b4fc" }}>
                    <i className="fa-solid fa-server me-2" />
                    {store.message || "Loading message from the backend (make sure your Python backend is running)..."}
                </div>
                <p className="text-secondary small">
                    Edit <code>src/front/pages/Home.jsx</code> or <code>src/api/routes.py</code> to get started.
                </p>
            </div>
        </div>
    );
};
