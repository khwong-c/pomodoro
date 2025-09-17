import ReactPlayer from "react-player";

const Player = (prop:{}) => {
    return <ReactPlayer
        src={"https://www.youtube.com/watch?v=IyZXQa0rxqk"}
        style={{height: 'auto', aspectRatio: '16/9'}}
        // onStart={() => setState1(prev => ({...prev, playing: true}))}
        // onPause={() => setState1(prev => ({...prev, playing: false}))}
        // onPlay={() => setState1(prev => ({...prev, playing: true}))}
        // {...state1}
    />
}

export default Player;