import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    async function GithubProfile() {
      const response = await fetch("https://api.github.com/users");
      const data = await response.json();
      setUsers(data);
    }
    GithubProfile();
  }, []);

  function handleChange(e) {
    setName(e.target.value);
  }

  const filteredUsers = users.filter(user =>
    user.login.toLowerCase().includes(name.toLowerCase())
  );

  return (
    <>
      <div className="container">

        <h1 className="title">🚀 Github Users Explorer</h1>
         {/* <br></br>
         <br></br> */}
        <input
          type="text"
          placeholder="Search Github User..."
          value={name}
          onChange={handleChange}
          className="search"
        />

        <div className="users">

          {filteredUsers.map(user => (
            <div className="card" key={user.login}>
              <img src={user.avatar_url} alt="avatar" />
              <h3>{user.login}</h3>
              <a href={user.html_url} target="_blank">View Profile</a>
            </div>
          ))}

        </div>

      </div>
    </>
  );
}

export default App;