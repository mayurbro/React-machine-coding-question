export default function ({ users, onClickUser }) {
  return (
    <ul>
      {users.map((user, index) => (
        <li style={{ cursor: "pointer" }} key={index} onClick={onClickUser}>
          {user}
        </li>
      ))}
    </ul>
  );
}
