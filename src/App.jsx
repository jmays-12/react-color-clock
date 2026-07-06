import { useState, useEffect } from "react";
import { format } from "date-fns"
import Clock from "./Clock.jsx";

function App() {

    return (
        <>
            <div>
                <h1 className="timeHeading">Current local time and date:</h1>
                    <Clock />
            </div>
        </>
    );
}

export default App;