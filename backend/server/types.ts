export interface SongMetadata {
  title: string
  artist: string
  album: string
  duration: number
  coverUrl: string
}

export interface SongEntry extends SongMetadata {
  id: string
}
