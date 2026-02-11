import { parseFile } from "music-metadata"
import type { SongMetadata } from "../types"

const AUDIO_EXT = new Set([".mp3", ".m4a", ".flac", ".wav", ".aac", ".ogg", ".webm"])

export function isAudioFile(filename: string): boolean {
  const ext = filename.slice(filename.lastIndexOf(".")).toLowerCase()
  return AUDIO_EXT.has(ext)
}

export async function getMetadata(filePath: string): Promise<SongMetadata | null> {
  try {
    const metadata = await parseFile(filePath)
    const duration = metadata.format.duration != null ? Math.round(metadata.format.duration) : 0
    const common = metadata.common
    return {
      title: common.title ?? "Unknown",
      artist: common.artist ?? "Unknown Artist",
      album: common.album ?? "Unknown Album",
      duration,
      coverUrl: "", // Can be filled from picture later if needed
    }
  } catch {
    return null
  }
}
