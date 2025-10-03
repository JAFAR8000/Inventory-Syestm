import React, { createContext, useContext, useState } from "react";
interface PropType {
  children: React.ReactNode;
}

const ContextApp = createContext<any>(null);
const AppContext: React.FC<PropType> = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });
  return (
    <ContextApp.Provider value={{ user, setUser }}>
      {children}
    </ContextApp.Provider>
  );
};
const useApp = () => {
  const appContext = useContext(ContextApp);
  if (!appContext) throw new Error("values must be used within a AppContext");
  return appContext;
};
export { AppContext, useApp };
