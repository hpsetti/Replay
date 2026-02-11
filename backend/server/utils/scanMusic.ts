import { readdir } from "node:fs/promises"
import { join, basename, extname } from "node:path"
import { getMetadata, isAudioFile } from "./metadata"
import type { SongEntry } from "../types"

function titleFromPath(filePath: string): string {
  return basename(filePath, extname(filePath)) || basename(filePath)
}

function useFilenameForTitle(meta: { title?: string } | null, filePath: string): string {
  const t = meta?.title?.trim()
  if (!t || t.toLowerCase() === "unknown") return titleFromPath(filePath)
  return t
}

export interface ScanResult {
  songs: SongEntry[]
  paths: string[]
}

export async function scanMusicFolder(dirPath: string): Promise<ScanResult> {
  const songs: SongEntry[] = []
  const files = await collectAudioFiles(dirPath)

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

  return { songs, paths: files }
}

async function walkDir(dir: string, result: string[]): Promise<void> {
  const items = await readdir(dir, { withFileTypes: true })
  for (const item of items) {
    const full = join(dir, item.name)
    if (item.isDirectory()) {
      await walkDir(full, result)
    } else if (item.isFile() && isAudioFile(item.name)) {
      result.push(full)
    }
  }
}

async function collectAudioFiles(dirPath: string): Promise<string[]> {
  const result: string[] = []
  await walkDir(dirPath, result)
  return result
}
