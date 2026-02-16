import "bulma/css/bulma.css";
import { useEffect, useState } from "react";
import UserForm, { type UserFormState } from './forms/User';

import './App.css'

type User = UserFormState & {id: number};

function App() {

  const [users, setUsers] = useState<User[]>([]);

  async function fetchUsers() {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data: User[] = await res.json();
    setUsers(data);
  }

  useEffect(() => {
    fetchUsers()
  }, []);

  return (
    <div className="App">
      <ul>
        {users.map(user => <li key={user.id}>{user.name}</li>)}
      </ul>
      <UserForm handleSubmit={user => setUsers([...users, {...user, id: Date.now()}])}/>
    </div>
  )
}

export default App;