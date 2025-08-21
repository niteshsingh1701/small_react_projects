import React from "react";
import UserContext from "./useContext"; // Import the UserContext

const UseContextProvider = ({ children }) => {
  const [user, setUser] = React.useState(null); // State to hold user data
  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

export default UseContextProvider; // Export the provider component for use in the app
