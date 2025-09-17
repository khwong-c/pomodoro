const SessionStatus = (props: {}) => {
    const sessionType = "Session Type Text";
    const currentSession = 0;
    return (
        <div className="w-full flex items-center gap-4">
            <div
                className="w-fit bg-blue-800 rounded-2xl mb-4 p-4 content-center place-items-center justify-center items-center flex-3">
                {sessionType}
            </div>
            <div
                className="w-fit bg-blue-800 rounded-2xl mb-4 p-4 content-center place-items-center justify-center items-center flex-1">
                Session: No. {currentSession + 1}
            </div>
        </div>
    );
}
export default SessionStatus;