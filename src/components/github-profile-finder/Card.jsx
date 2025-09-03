export default function Card({ user }) {
  const {
    avatar_url,
    login,
    followers,
    following,
    public_repos,
    created_at,
    html_url,
  } = user;

  const createdDate = new Date(created_at);
  return (
    <div className="user">
      <div>
        <img className="avatar" src={avatar_url} alt={login} />
      </div>
      <div className="name-container">
        <a href={html_url}>{login}</a>
        <p>
          User joined on{" "}
          {`${createdDate.getDate()} ${createdDate.toLocaleString("en-us", {
            month: "short",
          })} ${createdDate.getFullYear()}`}
        </p>
      </div>
      <div className="profile-info">
        <div>
          <p>Public Repository</p>
          <p>{public_repos}</p>
        </div>

        <div>
          <p>Followers</p>
          <p>{followers}</p>
        </div>

        <div>
          <p>Following</p>
          <p>{following}</p>
        </div>
      </div>
    </div>
  );
}
