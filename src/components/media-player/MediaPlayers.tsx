import Player from "./Player.tsx";
import {useAppState} from "../../providers/appStateContext.ts";

const MediaPlayers = (prop: {}) => {
    const appState = useAppState();
    return (
        <div className="w-full grid grid-cols-2 gap-2">
            <div className="w-full content-center items-center justify-center place-items-center">
                {
                    appState.workPlayer.url != "" ?
                        <Player
                            url={appState.workPlayer.url}
                            playing={appState.started && appState.sessions[appState.currentSession].type == 'work'}
                            volume={appState.volume}
                        />
                        : null
                }
            </div>
            <div className="w-full content-center items-center justify-center place-items-center">
                {
                    appState.restPlayer.url != "" ?
                        <Player
                            url={appState.restPlayer.url}
                            playing={appState.started && appState.sessions[appState.currentSession].type == 'rest'}
                            volume={appState.volume}
                        />
                        : null
                }
            </div>
        </div>
    )
}

export default MediaPlayers;