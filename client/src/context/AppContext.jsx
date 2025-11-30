import { createContext } from "react";

//Think of this as a global storage box. Any component that uses this context can access the data inside it.
export const AppContext = createContext()


export const AppContextProvider = (props) => {
    //Define the Values to Share
    const value ={

    }

    //value={value} → passes all your global data down.
    //props.children ensures the inner app components are still rendered.
    return <AppContext.Provider value={value}>
        {props.children}
    </AppContext.Provider>

}