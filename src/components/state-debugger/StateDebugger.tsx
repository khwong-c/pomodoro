import {useAppState} from "../../providers/appStateContext.ts";

const StateDebugger = () => {
    const appState = useAppState();
    return (
        <div className="content-center justify-center items-center h-full m-4">
            <textarea className="w-full h-full" value={JSON.stringify(appState, null, 2)} readOnly={true}/>
        </div>
    )
}
export default StateDebugger;