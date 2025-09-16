import {useReducer, type PropsWithChildren, useState} from "react";
import {AppStateContext, appStateController, AppStateControllerContext} from "./appStateContext.ts";
import appStateReducer from "./appStateReducer.ts";

const AppStateProvider = (props: PropsWithChildren) => {
    const {children} = props;
    const [appState, appStateDispatcher] = useReducer(appStateReducer, {});

    return (
        <AppStateContext.Provider value={appState}>
            <AppStateControllerContext.Provider value={appStateController(appStateDispatcher)}>
                {children}
            </AppStateControllerContext.Provider>
        </AppStateContext.Provider>
    )
}

export default AppStateProvider;