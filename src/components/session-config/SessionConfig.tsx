import {type Session} from "../../providers/appStateContext.ts";
import {useAppStateController} from "../../providers/appStateReducer.ts"
import {type PropsWithChildren, useEffect, useState} from "react";

const sessionChoices: ({ name: string } & { sessions: Session[] })[] = [
    {
        name: "Dev",
        sessions: [
            {type: "work", length: 30},
            {type: "rest", length: 30},
            {type: "work", length: 30},
        ]
    }, {
        name: "Default",
        sessions: [
            {type: "work", length: 1800},
            {type: "rest", length: 300},
            {type: "work", length: 1800},
        ]
    }
];

const SessionsSelector = (props: {
    value: string,
    setValue: (value: string) => void
}) => {
    const {value, setValue} = props;
    const appController = useAppStateController();
    return (
        <div>
            <label>Select Sessions: </label>
            <select
                id="session-selector" value={value}
                onChange={(e) => {
                    const value = e.target.value;
                    appController.setSessions(
                        sessionChoices.filter(conf => conf.name == value)[0].sessions
                    );
                    setValue(value);
                }}
            >
                {sessionChoices.map((item, i) => (
                    <option id={`sessions-select-${i}`} key={i} value={item.name}>{item.name}</option>
                ))}
            </select>
        </div>
    )
}

const defaultWorkVideo = "https://www.youtube.com/watch?v=IyZXQa0rxqk"
const defaultRestVideo = "https://www.youtube.com/watch?v=h9K46rHwkBk"

const VideoSelector = (props: {
    defaultValue: string,
    updateFunc: (url: string) => void,
}) => {
    const {defaultValue, updateFunc} = props
    const [urlInput, setUrlInput] = useState(defaultValue);
    useEffect(() => {
        updateFunc(defaultValue)
    }, []);

    return (<div className="w-full">
        <input value={urlInput}
               onChange={(e) => setUrlInput(e.target.value)}
               onKeyUp={(e) => {
                   if(e.key === "Enter") {
                       updateFunc(urlInput)
                   }
               }}
               className="w-80"
        />
        <button onClick={() => updateFunc(urlInput)}>
            Set Video
        </button>
    </div>)
}

const SessionConfig = (props: PropsWithChildren) => {
    const appController = useAppStateController();
    const [selectedSessions, setSelectedSessions] = useState(sessionChoices[0].name);
    useEffect(() => {
        appController.setSessions(sessionChoices[0].sessions);
        appController.setWorkVideo(defaultWorkVideo);
        appController.setRestVideo(defaultRestVideo);
    }, [])
    return (
        <div className="w-full h-full m-4 items-center justify-center content-center bg-emerald-900">
            <SessionsSelector value={selectedSessions} setValue={setSelectedSessions}/>
            Work Video:<VideoSelector defaultValue={defaultWorkVideo} updateFunc={appController.setWorkVideo}/>
            Rest Video:<VideoSelector defaultValue={defaultRestVideo} updateFunc={appController.setRestVideo}/>
            <button onClick={() => {
                appController.startSessions()
            }}>Start</button>
        </div>
    )
}

export default SessionConfig;