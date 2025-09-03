import { useState, useEffect } from "react";
import Suggestions from "./Suggestions";

export default function AutocpmpleteSearch() {
  const [users, setUsers] = useState([]);
  const [searchUser, setSearchUser] = useState("");
  const [filteredUsers, setFilteredUser] = useState([]);
  const [dropDown, setDropDown] = useState(false);

  async function fetchUsers() {
    const reponse = await fetch("https://dummyjson.com/users");
    const data = await reponse.json();

    setUsers(data.users.map((user) => user.firstName));
  }

  function onClickUser(e) {
    console.log("onclick call");
    setSearchUser(e.target.innerText);
    setDropDown(false);

    setFilteredUser([]);
  }

  function handleSearchUser(e) {
    const query = e.target.value.toLowerCase();
    setSearchUser(query);

    if (query.length > 1) {
      const filteredData = users.filter(
        (item) => item.toLowerCase().indexOf(query) > -1
      );
      setFilteredUser(filteredData);
      setDropDown(true);
    }
  }
  useEffect(() => {
    fetchUsers();
  }, []);

  //   console.log(searchUser);
  //   console.log(users);
  console.log(searchUser);
  console.log(filteredUsers);
  console.log(dropDown);
  console.log(filteredUsers);
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        margin: "20px auto",
      }}
    >
      <input
        style={{ width: "200px" }}
        type="text"
        value={searchUser}
        placeholder="Search User here..."
        onChange={handleSearchUser}
      />

      {dropDown && searchUser.length > 0 ? (
        <Suggestions users={filteredUsers} onClickUser={onClickUser} />
      ) : null}
    </div>
  );
}
