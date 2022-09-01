import React from "react";
import Login from "../pages/auth-pages/login";
import Signup from "../pages/auth-pages/signup";
import ForgotPassword from "../pages/auth-pages/forgot-password";
import ResetPassword from "../pages/auth-pages/reset-password";

const authRoutes = [
    {
        path: "/user-login",
        element: <Login/>,
    },
    {
        path: "/user-signup",
        element: <Signup/>
    },
    {
        path: "/user-password-recovery",
        element: <ForgotPassword/>
    },
    {
        path: "/auth-pages/reset-password",
        element: <ResetPassword/>
    }
];

export default authRoutes;
