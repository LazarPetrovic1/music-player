import { createContext, useState } from "react";

export const AlertsContext = createContext();

export function AlertsContextProvider({ children }) {
  const [alerts, setAlerts] = useState(() => []);
  const addAlert = ({ msg }) => setAlerts((prev) => [...prev, { msg, id: crypto.randomUUID() }]);
  const removeAlert = (id) => setAlerts((prev) => prev.filter(x => x.id !== id));
  return (
    <AlertsContext.Provider value={{ alerts, addAlert, removeAlert }}>
      {children}
    </AlertsContext.Provider>
  )
}