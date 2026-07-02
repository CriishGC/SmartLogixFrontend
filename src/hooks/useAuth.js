import { useState } from "react";
import {
    getSaveToken,
    getSaveUser,
    clearLogin
} from "../service/authService";

export function useAuth() {
    const [isLogin, setIsLogin] = useState(
        Boolean(getSaveToken() && getSaveUser())
    );

    function loginSuccess() {
        setIsLogin(true);
    }

    function logout() {
        clearLogin();
        setIsLogin(false);
    }

    return {
        isLogin,
        user: getSaveUser(),
        loginSuccess,
        logout
    };
}