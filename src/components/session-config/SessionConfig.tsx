import {type Session} from "../../providers/appStateContext.ts";
import {useAppStateController} from "../../providers/appStateReducer.ts"
import {useEffect, useState} from "react";

const sessionChoices: ({ name: String } & { sessions: Session[] })[] = [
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

const SessionConfig = (props: Props) => {
    const appController = useAppStateController();
    const [selectedSessions, setSelectedSessions] = useState(sessionChoices[0].name);
    useEffect(() => {
        appController.setSessions(sessionChoices[0].sessions);
    },[])
    return (
        <div className="w-full h-full m-4 items-center justify-center content-center bg-emerald-900">
            <SessionsSelector value={selectedSessions} setValue={setSelectedSessions}/>
        </div>
    )
}

export default SessionConfig;