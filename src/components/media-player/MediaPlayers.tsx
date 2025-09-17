import Player from "./Player.tsx";

const MediaPlayers = (prop: {}) => {
    return (
        <div className="w-full grid grid-cols-2 gap-2">
            <div className="w-full content-center items-center justify-center place-items-center">
                <Player/>
            </div>
            <div className="w-full content-center items-center justify-center place-items-center">
                <Player/>
            </div>
        </div>
    )
}

export default MediaPlayers;