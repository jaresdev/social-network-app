import { useParams } from "react-router-dom"
import { useState, useEffect } from "react"
import AlbumsList from './AlbumList'
import TodoList from './TodoList'

function UserDetail() {
  const { id } = useParams()
  const [user, setUser] = useState(null)
  const [albums, setAlbums] = useState([])
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetch(`https://jsonplaceholder.typicode.com/users/${id}`).then(res => res.json()),
      fetch(`https://jsonplaceholder.typicode.com/users/${id}/albums`).then(res => res.json()),
      fetch(`https://jsonplaceholder.typicode.com/users/${id}/todos`).then(res => res.json())
    ]).then(([userData, albumsData, todosData]) => {
      setUser(userData)
      setAlbums(albumsData)
      setTodos(todosData)
      setLoading(false)
    })
  }, [id])

  const handleTodosUpdate = (updatedTodos) => {
    setTodos(updatedTodos)
  }

  if (loading) return <div>Loading...</div>
  if (!user) return <div>User not found</div>

  return (
    <div className="user-detail">
      <h2>{user.name}</h2>
      <p><strong>Username:</strong> @{user.username}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>City:</strong> {user.address.city}</p>
      <p><strong>Website:</strong> {user.website}</p>
      <p><strong>Company:</strong> {user.company.name}</p>

      <AlbumsList albums={albums} />
      <TodoList todos={todos} onTodosUpdate={handleTodosUpdate} />
    </div>
  )
}

export default UserDetail