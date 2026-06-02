import { createContext, useEffect, useState } from "react";

export const userDataContext = createContext()

function getStoredTheme() {
  try {
    const raw = localStorage.getItem('app-theme');
    console.log('[Theme] Read from localStorage:', raw);
    if (raw === 'dark') return true;
    if (raw === 'light') return false;
    return false; // default
  } catch {
    return false;
  }
}

const UserContext = ({ children }) => {
  const [theme, setTheme] = useState(getStoredTheme)

  useEffect(() => {
    const body = document.body;
    body.classList.remove("black", "white");
    body.classList.add(theme ? "black" : "white");
    const value = theme ? 'dark' : 'light';
    localStorage.setItem('app-theme', value);
    console.log('[Theme] Saved to localStorage:', value);
  }, [theme]);

  return (
    <userDataContext.Provider value={{ theme, setTheme }}>
      {children}
    </userDataContext.Provider>
  )
}

export default UserContext