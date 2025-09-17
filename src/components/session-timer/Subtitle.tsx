const Subtitle = (props: {}) => {
    const subtitleText = "Time to focus."
    return (
        <div className="w-full flex items-center gap-4">
            <div
                className="w-full bg-blue-800 rounded-2xl mb-4 p-4 content-center place-items-center justify-center items-center">
                {subtitleText}
            </div>
        </div>
    )
}
export default Subtitle;