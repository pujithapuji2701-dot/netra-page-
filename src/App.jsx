
import { useState } from "react";
import Header from "./components/Header.jsx";
import Kpi from "./components/kpi.jsx";
import { initialRovers } from "./data/rovers.js";
import "./App.css";

export default function App() {
    const [rovers, setRovers] = useState(initialRovers);

    return (
        <>
            <Header />

            <main className="page">
                <Kpi rovers={rovers} />
            </main>
        </>
    );
}
