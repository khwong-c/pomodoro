import {createContext, useContext} from 'react';

export type Session = {
    type: "work" | "rest";
    length: number;
}

export type AppState = {
    sessions: Session[];
    started: boolean;
    currentSession: number;
    workPlayer: {
        url: string;
    };
    restPlayer: {
        url: string;
    };
}

export const defaultState: AppState = {
    sessions: [],
    started: false,
    currentSession: 0,
    workPlayer: {url:""},
    restPlayer: {url:""},
}

export const AppStateContext = createContext<AppState>(defaultState);

export const useAppState = () => useContext(AppStateContext);
