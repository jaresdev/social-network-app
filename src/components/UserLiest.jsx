import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users/')
      .then(res => res.json())
      .then(data => {
        setUsers(data)
        setLoading(false)
      })
  }, [])

  if (loading) return <div>Loading...</div>

  return (
    <div className='user-list'>
      <h2>Users</h2>
      {users.map(user => (
        <div key={user.id} className='user-card'>
          <h3>{user.name}</h3>
          <p>@{user.username}</p>
          <p>{user.email}</p>
          <Link to={`/user/${user.id}`}>View Profile</Link>
        </div>
      ))}
    </div>
  )
}

export default UserList;