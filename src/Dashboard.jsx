import { useState } from "react";

export default function Dashboard() {

    const [dashboard, setDashboard] = useState("");

    const handleClick = () => {
        setDashboard("Hyy u r in DashboardPage");
    };

    return (
        <>
            <h2 onClick={handleClick}>
                Dashboard
            </h2>

            <p>{dashboard}</p>
        </>
    );
}