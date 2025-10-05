import {createContext, useContext} from 'react';

export type Session = {
    type: "work" | "rest";
    length: number;
}

export type AppState = {
    sessions: Session[];
    workPlayer: {
        url: string;
    };
    restPlayer: {
        url: string;
    };
}

export const defaultState: AppState = {
    sessions: [],
    workPlayer: {url:""},
    restPlayer: {url:""},
}

export const AppStateContext = createContext<AppState>(defaultState);

export const useAppState = () => useContext(AppStateContext);
