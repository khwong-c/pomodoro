import type {AppState} from "./appStateContext.ts";

export type AppDispatchCommand = "reset"
export type AppDispatchPayload = {
    command: AppDispatchCommand;
} & Partial<{

}>

const appStateReducer = (prev: AppState, payload: AppDispatchPayload ) => {
    return prev
}

export default appStateReducer;