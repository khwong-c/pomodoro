// import {useState} from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'

import './App.css'
import SessionTimer from "./components/session-timer/SessionTimer.tsx";
import MediaPlayers from "./components/media-player/MediaPlayers.tsx";
import StateDebugger from "./components/state-debugger/StateDebugger.tsx";
import SessionConfig from "./components/session-config/SessionConfig.tsx"


const App = () => {
    return <div
        className="w-full bg-cyan-900 grid grid-cols-2 grid-rows-2 gap-4"
        style={{
            height: '80dvh',
        }}
    >
        <div className="content-center justify-center items-center"><SessionConfig/></div>
        <div className="content-center justify-center items-center"><StateDebugger/></div>
        <div className="content-center justify-center items-center"><SessionTimer/></div>
        <div className="content-center justify-center items-center"><MediaPlayers/></div>
    </div>
}


export default App
