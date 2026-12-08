import { RouterProvider } from "react-router";
import { router } from "./features/routes/router";
import { useState } from "react";
import { AuthContext } from "./features/context/AuthContext";

export default function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(
        localStorage.getItem("isAuthenticated") === "true"
    );

    return (
        <AuthContext value={{ isAuthenticated, setIsAuthenticated }}>
            <RouterProvider router={router} />
        </AuthContext>
    );
}