import { useEffect } from "react";
import { useStore } from "./store";

export const UndoButton = () => {
    const undo = useStore((state) => state.undo);
    const past = useStore((state) => state.past);

    // 🔁 Keyboard shortcut: Ctrl + Z
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.ctrlKey && e.key === "z") {
                e.preventDefault();
                undo();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [undo]);

    return (
        <button
            onClick={undo}
            disabled={past.length === 0}
            style={{
                padding: "8px 16px",
                margin: "10px",
                fontSize: "14px",
                cursor: past.length === 0 ? "not-allowed" : "pointer",
                opacity: past.length === 0 ? 0.5 : 1,
            }}
        >
            ⬅ Undo
        </button>
    );
};
