import { useState, useEffect } from "react"

function RecentAlbums() {
  const [recentAlbums, setRecentAlbums] = useState([])

  useEffect(() => {
    loadRecentAlbums()

    const handleUpdate = () => {
      loadRecentAlbums()
    }

    window.addEventListener('recentAlbumsUpdated', handleUpdate)

    return () => {
      window.removeEventListener('recentAlbumsUpdated', handleUpdate)
    }
  }, [])

  const loadRecentAlbums = () => {
    const recent = JSON.parse(localStorage.getItem('recentAlbums') || '[]')
    setRecentAlbums(recent)
  }

  if (recentAlbums.length === 0) return null

  return (
    <div className="recent-albums">
      <h3>Recently Visited Albums</h3>
      <div>
        {recentAlbums.map(album => (
          <span key={album.id} style={{marginRight: '1rem'}}>
            Album {album.id} "{album.title}"
          </span>
        ))}
      </div>
    </div>
  )
}

export default RecentAlbums