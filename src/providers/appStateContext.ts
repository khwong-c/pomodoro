import {createContext, useContext, type ActionDispatch} from 'react';
import type {AppDispatchPayload} from "./appStateReducer.ts";

export type AppState = {}

export const AppStateContext = createContext<AppState>({});
export const useAppState = () => useContext(AppStateContext);

export type AppStateControllerPayload = { command: string } & Partial<{}>

export const appStateController = (dispatcher: ActionDispatch<[payload: AppDispatchPayload]>) => {
    return (payload: AppStateControllerPayload) => {
    }
}

export const AppStateControllerContext = createContext<(payload: AppStateControllerPayload) => void>(
    () => {
        return
    }
);
export const useAppStateController = () => useContext(AppStateControllerContext);