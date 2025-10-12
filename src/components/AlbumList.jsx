import { useEffect, useState } from 'react'

function AlbumList({ albums }) {
  const [albumPhotos, setAlbumPhotos] = useState({})
  const [expandedAlbum, setExpandedAlbum] = useState(null)
  const [allPhotos, setAllPhotos] = useState([])

  if (!albums || albums.length === 0) return <div>No albums found</div>

  useEffect(() => {
    albums.forEach(album => {
      fetch(`https://jsonplaceholder.typicode.com/photos?albumId=${album.id}&_limit=1`)
        .then(res => res.json())
        .then(photos => {
          if (photos.length > 0) {
            setAlbumPhotos(prev => ({ ...prev, [album.id]: photos[0] }))
          }
        })
    })
  }, [albums])

  const handleAlbumClick = async (album) => {
    saveRecentAlbum(album)

    if (expandedAlbum === album.id) {
      setExpandedAlbum(null)
      setAllPhotos([])
    } else {
      setExpandedAlbum(album.id)
      const res = await fetch(`https://jsonplaceholder.typicode.com/photos?albumId=${album.id}`)
      const photos = await res.json()
      setAllPhotos(photos)
    }
  }

  const saveRecentAlbum = (album) => {
    const recent = JSON.parse(localStorage.getItem('recentAlbums') || '[]')
    const filtered = recent.filter(item => item.id !== album.id)
    const updated = [{ id: album.id, title: album.title }, ...filtered].slice(0, 5)
    localStorage.setItem('recentAlbums', JSON.stringify(updated))

    window.dispatchEvent(new Event('recentAlbumsUpdated'))
  }

  return (
    <div className='album-list'>
      <h3>Albums</h3>
      {albums.map(album => (
        <div key={album.id} className='album-card'>
          <div onClick={() => handleAlbumClick(album)} style={{ cursor: 'pointer' }}>
            <h4>{album.title}</h4>
            {albumPhotos[album.id] && (
              <img src={albumPhotos[album.id].url} alt={album.title} />
            )}
          </div>

          {expandedAlbum === album.id && (
            <div className='photos-grid'>
              {allPhotos.map(photo => (
                <div key={photo.id}>
                  <img src={photo.url} alt={photo.title} />
                  <p>{photo.title}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )

}

export default AlbumList