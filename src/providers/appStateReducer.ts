import {createContext, useContext} from "react";
import type {AppState, type Session} from "./appStateContext.ts";

export type AppDispatchPayload = {
    command: "reset" | "set-sessions" | "set-work-video" | "set-rest-video";
} & Partial<{
    sessions: Session[];
    videoURL: String;
}>

export const appStateReducer = (prev: AppState, payload: AppDispatchPayload) => {
    switch (payload.command) {
        case "set-sessions":
            return {
                ...prev,
                sessions: payload?.sessions ?? [],
            }
        case "set-work-video":
            return {
                ...prev,
                workVideoURL: payload?.videoURL ?? "",
            }
        case "set-rest-video":
            return {
                ...prev,
                restVideoURL: payload?.videoURL ?? "",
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