import {createContext, useContext} from 'react';

export type Session = {
    type: "work" | "rest";
    length: number;
}

export type AppState = {
    sessions: Session[];
    workVideoURL: string;
    restVideoURL: string;
}

export const AppStateContext = createContext<AppState>({
    sessions: [],
    workVideoURL: "",
    restVideoURL: "",
});
export const useAppState = () => useContext(AppStateContext);
