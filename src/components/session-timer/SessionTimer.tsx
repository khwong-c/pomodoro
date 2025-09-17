import TimerClock from "./TimerClock.tsx";

const SessionTimer = (
    prop: {}
) => {
    return (
        <div className="w-full grid grid-cols-1 gap-4">
            <div className="w-full content-center items-center justify-center place-items-center"><TimerClock/></div>
        </div>
    )
}
export default SessionTimer