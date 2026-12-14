import "./Banner.scss";
import { useState } from "react";

function Collapse () {
    const [open, setOpen] = useState(false)

    return (
        <div className="collapse">
            <h2 className="collapse-title"></h2>
            <div className="collapse-button">
                <button className="collapse-button">
                    Fiabilité
                </button>
                <button className="collapse-button">
                    Respect
                </button>
                <button className="collapse-button">
                    Service
                </button>
                <button className="collapse-button">
                    Sécurité
                </button>
            </div>
        </div>
    )
}