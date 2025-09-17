import TimerClock from "./TimerClock.tsx";
import SessionStatus from "./Status.tsx";
import Subtitle from "./Subtitle.tsx";

const SessionTimer = (
    prop: {}
) => {
    return (
        <div className="w-full grid grid-cols-1 gap-4">
            <div className="w-full content-center items-center justify-center place-items-center"><SessionStatus/></div>
            <div className="w-full content-center items-center justify-center place-items-center"><TimerClock/></div>
            <div className="w-full content-center items-center justify-center place-items-center"><Subtitle/></div>
        </div>
    )
}
export default SessionTimer