import {createContext, useContext, type ActionDispatch} from "react";
import type {AppState, Session} from "./appStateContext.ts";

export type AppDispatchPayload = {
    command: "reset" |
        "set-sessions" | "set-work-video" | "set-rest-video" |
        "set-volume" |
        "start-sessions" | "next-session";
} & Partial<{
    sessions: Session[];
    videoURL: string;
    volume: number;
}>

export const appStateReducer = (prev: AppState, payload: AppDispatchPayload): AppState => {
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
        case "start-sessions":
            return {
                ...prev,
                started: true,
                currentSession: 0,
            }
        case "next-session":
            return {
                ...prev,
                currentSession: prev.currentSession + 1,
            }
        case "reset":
            return {
                ...prev,
                started: false,
                currentSession: 0,
            }
        case "set-volume":
            return {
                ...prev,
                volume: payload?.volume ?? 0.0,
            }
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
        startSessions: () => {
            dispatcher({command: "start-sessions"});
        },
        setVolume: (volume: number) => {
            dispatcher({command: "set-volume", volume: volume});
        },
        fadeout: async (fadeTimeout: number) => {
            const updateInterval = 50;
            const count = Math.floor(fadeTimeout / updateInterval) + 1;
            const step = -1.0 / count;
            const volumeList = Array.from(
                { length: count },
                (_, index) => Math.max(1.0 + index * step, 0.0)
            );
            for (const volume of volumeList) {
                dispatcher({command: "set-volume", volume: volume});
                await sleep(updateInterval);
            }
        },
    }
}

export const AppStateControllerContext = createContext(appStateController(() => {
}));
export const useAppStateController = () => useContext(AppStateControllerContext);