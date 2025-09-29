import {createContext, useContext} from "react";
import type {AppState, type Session} from "./appStateContext.ts";

export type AppDispatchPayload = {
    command: "reset" | "set-sessions";
} & Partial<{
    sessions: Session[];
}>

export const appStateReducer = (prev: AppState, payload: AppDispatchPayload ) => {
    switch (payload.command) {
        case "set-sessions":
            return {
                ...prev,
                sessions: payload?.sessions ?? [],
            }
        case "reset":
            return prev
    }
    return prev
}


export const appStateController = (dispatcher: ActionDispatch<[payload: AppDispatchPayload]>) => {
    return {
        setSessions: (sessions: Session[]) => {
            dispatcher({command: "set-sessions", sessions: sessions});
        }
    }
}

export const AppStateControllerContext = createContext(appStateController(() => {
}));
export const useAppStateController = () => useContext(AppStateControllerContext);