import { useState } from "react";

export default function Settings() {

    const [settings, setSettings] = useState("");

    const handleClick = () => {
        setSettings("Hyy u r in SettingsPage");
    };

    return (
        <>
            <h2 onClick={handleClick}>
                Settings
            </h2>

            <p>{settings}</p>
        </>
    );
}
