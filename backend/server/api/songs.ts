import { eventHandler, getQuery } from "h3"
import { mkdir, writeFile } from "node:fs/promises"
import { join } from "node:path"
import { scanMusicFolder } from "../utils/scanmusic"

const DEFAULT_MUSIC_PATH = join(
  process.env.HOME || "",
  "Desktop",
  "Harish",
  "Music",
  "WFT_Downloaded_Files_24-12-2020_1-56-24"
)

const SAMPLE_DATA_PATH = join(
  process.cwd(),
  "..",
  "frontend",
  "src",
  "utils",
  "sampleSongData.json"
)

const DATA_DIR = join(process.cwd(), "server", "data")
const SONG_PATHS_PATH = join(DATA_DIR, "song-paths.json")

export default eventHandler(async (event) => {
  const query = getQuery(event)
  const scanPath = (query.path as string) || process.env.MUSIC_SCAN_PATH || DEFAULT_MUSIC_PATH

  const { songs, paths } = await scanMusicFolder(scanPath)
  await mkdir(DATA_DIR, { recursive: true })
  await writeFile(SAMPLE_DATA_PATH, JSON.stringify(songs, null, 2), "utf-8")
  await writeFile(SONG_PATHS_PATH, JSON.stringify(paths), "utf-8")

  return { ok: true, count: songs.length, path: SAMPLE_DATA_PATH }
})
