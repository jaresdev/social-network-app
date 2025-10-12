import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import UserList from './components/UserLiest';
import UserDetail from './components/UserDetail';
import RecentAlbums from './components/RecentAlbums';

function App() {

  return (
    <Router>
      <div className="app">
        <nav>
          <h1>Social Network</h1>
          <Link to="/">Users</Link>
        </nav>

        <RecentAlbums />

        <main>
          <Routes>
            <Route path="/" element={<UserList />} />
            <Route path="/user/:id" element={<UserDetail />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
