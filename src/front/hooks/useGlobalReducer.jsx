import { useContext, useReducer, createContext } from "react";
import storeReducer, { initialStore } from "../store";

// Create a context to hold the global state of the application
const StoreContext = createContext();

// Provider component that encapsulates the store and wraps it in a context provider
export function StoreProvider({ children }) {
    const [store, dispatch] = useReducer(storeReducer, initialStore());
    return (
        <StoreContext.Provider value={{ store, dispatch }}>
            {children}
        </StoreContext.Provider>
    );
}

// Custom hook to access the global store and dispatch function
export default function useGlobalReducer() {
    const context = useContext(StoreContext);
    if (!context) {
        throw new Error("useGlobalReducer must be used within a StoreProvider");
    }
    return context;
}
