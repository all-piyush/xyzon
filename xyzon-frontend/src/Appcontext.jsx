import { createContext, useState } from "react";

export const AppContext=createContext();
function AppContextProvider({children}){
    const [newuser,setnewuser]=useState(true);
    const[loggedin,setloggedin]=useState(false);
    const value={newuser,setnewuser,loggedin,setloggedin};
    return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
export default AppContextProvider;