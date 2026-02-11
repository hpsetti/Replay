import { eventHandler, getRouterParam, setResponseHeaders, createError } from "h3"
import { createReadStream, existsSync } from "node:fs"
import { join } from "node:path"
import { readFile } from "node:fs/promises"

const DATA_DIR = join(process.cwd(), "server", "data")
const SONG_PATHS_PATH = join(DATA_DIR, "song-paths.json")

const MIME: Record<string, string> = {
  ".mp3": "audio/mpeg",
  ".m4a": "audio/mp4",
  ".flac": "audio/flac",
  ".wav": "audio/wav",
  ".aac": "audio/aac",
  ".ogg": "audio/ogg",
  ".webm": "audio/webm",
}

function getMime(path: string): string {
  const ext = path.slice(path.lastIndexOf(".")).toLowerCase()
  return MIME[ext] ?? "application/octet-stream"
}

export default eventHandler(async (event) => {
  const id = getRouterParam(event, "id")
  const index = id != null ? parseInt(id, 10) : NaN
  if (!Number.isFinite(index) || index < 1) {
    throw createError({ statusCode: 400, message: "Invalid song id" })
  }

  if (!existsSync(SONG_PATHS_PATH)) {
    throw createError({
      statusCode: 503,
      message: "Song paths not loaded. Run a scan first (GET /api/songs or npm run scan).",
    })
  }

  const pathsJson = await readFile(SONG_PATHS_PATH, "utf-8")
  const paths: string[] = JSON.parse(pathsJson)
  const filePath = paths[index - 1]
  if (!filePath || !existsSync(filePath)) {
    throw createError({ statusCode: 404, message: "Song not found" })
  }

  setResponseHeaders(event, {
    "Content-Type": getMime(filePath),
    "Accept-Ranges": "bytes",
  })
  return createReadStream(filePath)
})
