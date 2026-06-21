import React, { useEffect } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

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
        <div className="text-center mt-5">
            <h1>Hello React + Flask!</h1>
            <p>
                <img
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/1200px-React-icon.svg.png"
                    style={{ width: "120px" }}
                    alt="React Logo"
                />
            </p>
            <div className="alert alert-info">
                {store.message || "Loading message from the backend (make sure your Python backend is running)..."}
            </div>
            <p>
                Edit <code>src/front/pages/Home.jsx</code> or <code>src/api/routes.py</code> to get started.
            </p>
        </div>
    );
};
