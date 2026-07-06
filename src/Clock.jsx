import { useState, useEffect } from "react";
//only using format from date-fns, so only import that function
import { format } from "date-fns";

export default function Clock() {
    const [time, setTime] = useState(() => new Date());
    //set up timer to refresh time every second
    useEffect(() => {
        const id = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(id);
    }, []);

    // Determine am/pm as a plain lowercase string so we can use it to change styling dynamically
    const period = format(time, "aaa");

    return (
        <div>
            <div className="timeContainer">
                <div className="timeRow">
                    <div className="time">
                        <span className="hour">{format(time, "h")}</span>
                        <span className="timeSeparator">:</span>
                        <span className="minute">{format(time, "mm")}</span>
                        <span className="timeSeparator">:</span>
                        <span className="second">{format(time, "ss")}</span>
                        <span className="ampm" data-period={period}>{period.toUpperCase()}</span>
                    </div>
                    <span className="timeZone">({format(time, "O")})</span>
                </div>
                <div className="dateRow">
                    <span className="day">{format(time, "EEEE")}</span>
                    <span className="dateSeparator">,</span>
                    <span className="month">{format(time, "LLLL")}</span>
                    <span className="dayOfMonth">{format(time, "do")}</span>
                    <span className="dateSeparator">,</span>
                    <span className="year">{format(time, "y")}</span>
                </div>
            </div>
        </div>
    );

};