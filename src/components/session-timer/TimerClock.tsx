import FlipClockCountdown from "@leenguyen/react-flip-clock-countdown";
import '@leenguyen/react-flip-clock-countdown/dist/index.css';


const TimerClock = (
    prop: {}
) => {
    return (
        <div
            className="w-fit bg-blue-800 rounded-2xl mb-4 p-4"
        >
            <FlipClockCountdown
                to="2026-01-01"
                renderMap={
                    // Days, Hours, Minutes, Seconds
                    [false, false, true, true]
                }
                showLabels={false}
                digitBlockStyle={{
                    width: "4rem",
                    height: "5rem",
                    fontSize: "3.5rem",
                }}
                spacing={{
                    clock: "1rem",
                    digitBlock: "1rem",
                }}
            />
        </div>
    )
}
export default TimerClock