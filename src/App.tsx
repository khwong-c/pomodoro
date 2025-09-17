// import {useState} from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'

import './App.css'
import TimerClock from "./components/session-timer/TimerClock.tsx";


const App = () => {
    return <div
        className="w-full bg-cyan-900 grid grid-cols-2 grid-rows-2"
        style={{
            height: '80dvh',
        }}
    >
        <div className="content-center justify-center items-center"> Fugu 1</div>
        <div className="content-center justify-center items-center"> Fugu 2</div>
        <div className="content-center justify-center items-center"> <TimerClock/></div>
        <div className="content-center justify-center items-center"> Fugu 4</div>
    </div>
}


export default App
