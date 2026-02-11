import { useState, useRef, useEffect } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import {
  IoPlaySkipBack,
  IoPlay,
  IoPause,
  IoPlaySkipForward,
  IoHeart,
  IoVolumeHigh,
  IoShuffle,
  IoRepeat,
  IoList,
  IoMusicalNotes,
} from "react-icons/io5";
import "./styles/Playerbar.css";

const API_BASE = import.meta.env.VITE_API_URL ?? "";

function formatDuration(seconds: number) {
  if (typeof seconds !== "number" || !Number.isFinite(seconds) || seconds < 0) {
    return "0:00";
  }
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function Playerbar() {
  const [isPlaying, setIsPlaying] = useState(false);
  // const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);
  const currentTrack = useSelector((state: RootState) => state.currentSong.song);

  const [currentTime, setCurrentTime] = useState(0);
  const duration = currentTrack?.duration;

  const playSong = () => {
    const audio = audioRef.current as HTMLAudioElement | null;
    if (!audio) return;
    const nextPlaying = !isPlaying;
    setIsPlaying(nextPlaying);
    if (nextPlaying) {
      audio.play();
    } else {
      audio.pause();
    }
  };

  useEffect(() => {
    const audio = audioRef.current as HTMLAudioElement | null;
    if (!audio) return;

    const onTimeUpdate = () => {
      setTimeout(() => {
        setCurrentTime(audio.currentTime);
      }, 1000);
    };

    audio.addEventListener("timeupdate", onTimeUpdate);

    if (currentTrack?.id) {
      audio.currentTime = 0;
      setCurrentTime(0);
      setIsPlaying(true);
      audio.play().catch(() => setIsPlaying(false));
    }

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
    };
  }, [currentTrack?.id]);

  const streamSrc = currentTrack?.id ? `${API_BASE}/api/stream/${currentTrack.id}` : undefined;

  return (
    <footer className="playerbar">
      <audio ref={audioRef} src={streamSrc} />
      <div className="playerbar__track">
        {currentTrack?.coverUrl ? (
          <img src={currentTrack.coverUrl} alt="" className="playerbar__art" />
        ) : (
          <div className="playerbar__art playerbar__art--placeholder" aria-hidden="true">
            <IoMusicalNotes className="playerbar__art-icon" />
          </div>
        )}
        <div className="playerbar__track-info">
          <span className="playerbar__title">{currentTrack?.title}</span>
          <span className="playerbar__artist">{currentTrack?.artist}</span>
        </div>
      </div>

      <div className="playerbar__center">
        <div className="playerbar__controls">
          <button
            type="button"
            className="playerbar__btn"
            aria-label="Previous"
          >
            <IoPlaySkipBack />
          </button>
          <button
            type="button"
            className="playerbar__btn playerbar__btn--primary"
            aria-label="Play"
            onClick={playSong}
          >
            {isPlaying ? <IoPause /> : <IoPlay />}
          </button>
          <button type="button" className="playerbar__btn" aria-label="Next">
            <IoPlaySkipForward />
          </button>
        </div>
        <div className="playerbar__progress-wrap">
          <span className="playerbar__time playerbar__time--current">
            {formatDuration(currentTime)}
          </span>
          <div className="playerbar__progress-bar">
            <div
              className="playerbar__progress-fill"
              style={{
                width: `${duration && duration > 0 ? (currentTime / duration) * 100 : 0}%`,
              }}
            />
          </div>
          <span className="playerbar__time playerbar__time--total">
            {formatDuration(duration ?? 0)}
          </span>
        </div>
      </div>

      <div className="playerbar__right">
        <button
          type="button"
          className="playerbar__btn playerbar__btn--like"
          aria-label="Like"
        >
          <IoHeart />
        </button>
        <div className="playerbar__volume-wrap">
          <IoVolumeHigh className="playerbar__volume-icon" aria-hidden="true" />
          <div className="playerbar__volume-bar">
            <div className="playerbar__volume-fill" style={{ width: "70%" }} />
          </div>
        </div>
        <button type="button" className="playerbar__btn" aria-label="Shuffle">
          <IoShuffle />
        </button>
        <button type="button" className="playerbar__btn" aria-label="Repeat">
          <IoRepeat />
        </button>
        <button type="button" className="playerbar__btn" aria-label="Queue">
          <IoList />
        </button>
      </div>
    </footer>
  );
}

export default Playerbar;
