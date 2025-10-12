import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import UserList from './components/UserLiest';

function App() {

  return (
    <Router>
      <div className="app">
        <nav>
          <h1>Social Network</h1>
          <Link to="/">Users</Link>
        </nav>

        <main>
          <Routes>
            <Route path="/" element={<UserList />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
