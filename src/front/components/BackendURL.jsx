import React from "react";

const Dark = ({ children }) => <span className="bg-dark text-white px-1 rounded">{children}</span>;

export const BackendURL = () => (
    <div className="mt-5 pt-5 w-50 mx-auto">
        <h2>Missing BACKEND_URL env variable</h2>
        <p>There is a file called <Dark>.env</Dark> that contains the environmental variables for your project.</p>
        <p>There is a variable called <Dark>VITE_BACKEND_URL</Dark> that needs to be set manually.</p>
        <p>
            Create or edit the <Dark>.env</Dark> file at the root of your project and add:
        </p>
        <pre className="bg-light p-3 rounded">
            VITE_BACKEND_URL=http://localhost:3001
        </pre>
        <p>Then restart the frontend development server.</p>
    </div>
);
