import { useEffect } from "react";
import Dashboard from "./Dashboard";
import Report from "./Reports";
import Settings from "./Settings";
import Users from "./Users";
import { useNavigate } from "react-router-dom";

export default function Home() {
    const user = JSON.parse(sessionStorage.getItem('user'));
    console.log(user)

    const navigate = useNavigate()

    const handleLogout = () => {
        sessionStorage.removeItem('user');
        navigate('/login');
    };

    return (<>
        <h2>Welcome, {user.role.toUpperCase()}!</h2>
        {user.dashboard && <Dashboard />}
        {user.report && <Report />}
        {user.settings && <Settings />}
        {user.user && <Users />}

        {!user.dashboard && !user.report && !user.settings && !user.user && (
            <p>You don't have access to any sections.</p>
        )}

        <button onClick={handleLogout}>logout</button>
    </>)
}