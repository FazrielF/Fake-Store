import { redirect } from "react-router-dom";

export function auth() {
    const access_token = localStorage.getItem("access_token");
    if (!access_token) {
        return redirect("/login");
    }
    return null;
}

export function nonAuth() {
    const access_token = localStorage.getItem("access_token");
    if (access_token) {
        return redirect("/");
    }
    return null;
}