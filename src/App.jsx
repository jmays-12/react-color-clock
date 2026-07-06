import { useState, useEffect } from "react";
//only using format from date-fns, so only import that function
import { format } from "date-fns";

function App() {
    const [time, setTime] = useState(() => new Date());

    //set up timer loop to refresh time every second
    useEffect(() => {
        const id = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(id);
    }, []);


    //pre-format time and date variables for readability
    const hour = format(time, "h");
    const minute = format(time, "mm");
    const second = format(time, "ss");
    const timeZone = format(time, "O");
    const period = format(time, "aaa");
    const day = format(time, "EEEE");
    const month = format(time, "LLLL");
    const dayOfMonth = format(time, "do");
    const year = format(time, "y");

    return (
        <>
            <div>
                <h1 className="timeHeading">Current local time and date:</h1>

                <div className="timeContainer">
                    <div className="timeRow">
                        <div className="time">
                            <span className="hour">{hour}</span>
                            <span className="timeSeparator">:</span>
                            <span className="minute">{minute}</span>
                            <span className="timeSeparator">:</span>
                            <span className="second">{second}</span>
                            <span className="ampm" data-period={period}>
                                {period.toUpperCase()}
                            </span>
                            {/* add am or pm to data-period so css can use it for dynamic styling*/}
                        </div>

                        <span className="timeZone">{timeZone}</span>
                    </div>

                    <div className="dateRow">
                        <span className="day">{day}</span>
                        <span className="dateSeparator">,</span>
                        <span className="month">{month}</span>
                        <span className="dayOfMonth">{dayOfMonth}</span>
                        <span className="dateSeparator">,</span>
                        <span className="year">{year}</span>
                    </div>
                </div>
            </div>
        </>
    );
}

export default App;