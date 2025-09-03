import { useState } from "react";
import Card from "./card";
import "./style.css";
export default function ProfileFinder() {
  // setting state for search results
  const [searchUser, setSearchUser] = useState("mayurbro");

  // seeting state for user
  const [user, setUser] = useState(null);

  const [isLoading, setIsLoading] = useState(false);

  async function handleUserProfile() {
    try {
      setIsLoading(true);
      const response = await fetch(
        `https://api.github.com/users/${searchUser}`
      );
      const user = await response.json();
      setUser(user);
      setIsLoading(false);
      setSearchUser("");
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  }
  console.log(searchUser);
  console.log(user);
  if (isLoading) {
    return <div>Please wait ! Data is Loading</div>;
  }
  return (
    <div className="github-profile-container">
      <div className="input-wrapper">
        <input
          type="text"
          value={searchUser}
          onChange={(e) => setSearchUser(e.target.value)}
          placeholder="Search a user profile"
        />
        <button onClick={handleUserProfile}>Search</button>
      </div>
      {user && user ? <Card user={user} /> : null}
    </div>
  );
}
