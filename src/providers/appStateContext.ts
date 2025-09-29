import {createContext, useContext} from 'react';

export type Session = {
    type: "work" | "rest";
    length: number;
}

export type AppState = {
    sessions: Session[];
}

export const AppStateContext = createContext<AppState>({
    sessions: [],
});
export const useAppState = () => useContext(AppStateContext);
