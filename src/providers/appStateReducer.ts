import {createContext, useContext, type ActionDispatch} from "react";
import type {AppState, Session} from "./appStateContext.ts";

export type AppDispatchPayload = {
    command: "reset" | "set-sessions" | "set-work-video" | "set-rest-video";
} & Partial<{
    sessions: Session[];
    videoURL: string;
}>

export const appStateReducer = (prev: AppState, payload: AppDispatchPayload) : AppState => {
    switch (payload.command) {
        case "set-sessions":
            return {
                ...prev,
                sessions: payload?.sessions ?? [],
            }
        case "set-work-video":
            return {
                ...prev,
                workPlayer: {
                    ...prev.workPlayer,
                    url: payload?.videoURL ?? ""
                },
            }
        case "set-rest-video":
            return {
                ...prev,
                restPlayer: {
                    ...prev.restPlayer,
                    url: payload?.videoURL ?? ""
                },
            }
        case "reset":
            return prev
        default:
            return prev;
    }
}


export const appStateController = (dispatcher: ActionDispatch<[payload: AppDispatchPayload]>) => {
    return {
        setSessions: (sessions: Session[]) => {
            dispatcher({command: "set-sessions", sessions: sessions});
        },
        setWorkVideo: (url: string) => {
            dispatcher({command: "set-work-video", videoURL: url});
        },
        setRestVideo: (url: string) => {
            dispatcher({command: "set-rest-video", videoURL: url});
        },
    }
}

export const AppStateControllerContext = createContext(appStateController(() => {
}));
export const useAppStateController = () => useContext(AppStateControllerContext);