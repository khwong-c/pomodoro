import ReactPlayer from "react-player";

const Player = (props: {
    url: string;
    playing: boolean;
    volume: number;
}) => {
    const {url, playing, volume} = props;
    return <ReactPlayer
        src={url}
        style={{height: 'auto', aspectRatio: '16/9'}}
        playing={playing}
        loop={true}
        volume={volume}
        // onStart={() => setState1(prev => ({...prev, playing: true}))}
        // onPause={() => setState1(prev => ({...prev, playing: false}))}
        // onPlay={() => setState1(prev => ({...prev, playing: true}))}
        // {...state1}
    />
}

export default Player;