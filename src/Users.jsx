import { useState } from "react";

export default function Users() {

    const [users, setUsers] = useState("");

    const handleClick = () => {
        setUsers("Hyy u r in UsersPage");
    };

    return (
        <>
            <h2 onClick={handleClick}>
                Users
            </h2>

            <p>{users}</p>
        </>
    );
}