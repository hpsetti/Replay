/**
 * Standalone script to scan a music folder and write results to
 * frontend/src/utils/sampleSongData.json. Run from backend: npm run scan
 *
 * Uses MUSIC_SCAN_PATH env or default: ~/Desktop/Harish/Music/WFT_Downloaded_Files_24-12-2020_1-56-24
 */
import { readdir } from "node:fs/promises"
import { writeFile } from "node:fs/promises"
import { join, dirname, basename, extname } from "node:path"
import { fileURLToPath } from "node:url"
import { parseFile } from "music-metadata"

const __dirname = dirname(fileURLToPath(import.meta.url))
const AUDIO_EXT = new Set([".mp3", ".m4a", ".flac", ".wav", ".aac", ".ogg", ".webm"])

function isAudioFile(filename) {
  const ext = filename.slice(filename.lastIndexOf(".")).toLowerCase()
  return AUDIO_EXT.has(ext)
}

function titleFromPath(filePath) {
  return basename(filePath, extname(filePath)) || basename(filePath)
}

function useFilenameForTitle(meta, filePath) {
  const t = meta?.title?.trim()
  if (!t || t.toLowerCase() === "unknown") return titleFromPath(filePath)
  return t
}

async function collectAudioFiles(dirPath) {
  const result = []
  async function walk(dir) {
    const items = await readdir(dir, { withFileTypes: true })
    for (const item of items) {
      const full = join(dir, item.name)
      if (item.isDirectory()) await walk(full)
      else if (item.isFile() && isAudioFile(item.name)) result.push(full)
    }
  }
  await walk(dirPath)
  return result
}

async function getMetadata(filePath) {
  try {
    const metadata = await parseFile(filePath)
    const duration = metadata.format.duration != null ? Math.round(metadata.format.duration) : 0
    const common = metadata.common
    return {
      title: common.title ?? "Unknown",
      artist: common.artist ?? "Unknown Artist",
      album: common.album ?? "Unknown Album",
      duration,
      coverUrl: "",
    }
  } catch {
    return null
  }
}

const defaultMusicPath = join(
  process.env.HOME || "",
  "Desktop",
  "Harish",
  "Music",
  "WFT_Downloaded_Files_24-12-2020_1-56-24"
)
const scanPath = process.env.MUSIC_SCAN_PATH || defaultMusicPath
const frontendOutPath = join(__dirname, "..", "..", "frontend", "src", "utils", "sampleSongData.json")
const dataDir = join(__dirname, "..", "server", "data")
const pathsOutPath = join(dataDir, "song-paths.json")

const { mkdir } = await import("node:fs/promises")
await mkdir(dataDir, { recursive: true })

const files = await collectAudioFiles(scanPath)
const songs = []
for (let i = 0; i < files.length; i++) {
  const meta = await getMetadata(files[i])
  songs.push({
    id: String(i + 1),
    title: useFilenameForTitle(meta, files[i]),
    artist: meta?.artist ?? "Unknown Artist",
    album: meta?.album ?? "Unknown Album",
    duration: meta?.duration ?? 0,
    coverUrl: meta?.coverUrl ?? "",
  })
}

await writeFile(frontendOutPath, JSON.stringify(songs, null, 2), "utf-8")
await writeFile(pathsOutPath, JSON.stringify(files), "utf-8")
console.log(`Scanned ${scanPath}: ${songs.length} songs written to ${frontendOutPath} and ${pathsOutPath}`)
