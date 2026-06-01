import { Children, createContext, useEffect, useState } from "react";

export const userDataContext = createContext()

const UserContext = ({children}) => {
  const [theme,setTheme] = useState(false)
    useEffect(() => {
    const body = document.body;
    body.classList.remove("black", "white");
    body.classList.add(theme ? "black" : "white");
  }, [theme]);
  return (
    <userDataContext.Provider value={{ theme, setTheme }}>
        {children}
    </userDataContext.Provider>
  )
}

export default UserContext