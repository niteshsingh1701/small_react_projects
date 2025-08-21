import React, { useContext } from "react";
import UserContext from "../context/useContext"; // Import the UserContext

const Profile = () => {
  const { user } = useContext(UserContext); // Access user data from context
  return (
    <div>
      <h2>Profile</h2>
      {user ? (
        <div>
          <p>Username: {user.username}</p>
          <p>Password: {user.password}</p>
        </div>
      ) : (
        <p>No user is logged in.</p>
      )}
    </div>
  );
};

export default Profile;
