import { useState } from "react";

export default function Reports() {

    const [Reports, setReports] = useState("");

    const handleClick = () => {
        setReports("Hyy u r in ReportsPage");
    };

    return (
        <>
            <h2 onClick={handleClick}>
                Reports
            </h2>

            <p>{Reports}</p>
        </>
    );
}