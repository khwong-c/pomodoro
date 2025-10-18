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
    volume: number;
}

export const defaultState: AppState = {
    sessions: [],
    started: false,
    currentSession: 0,
    workPlayer: {url:""},
    restPlayer: {url:""},
    volume: 0.0,
}

export const AppStateContext = createContext<AppState>(defaultState);

export const useAppState = () => useContext(AppStateContext);
