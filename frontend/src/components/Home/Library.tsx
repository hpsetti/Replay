import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { IoMusicalNotes } from "react-icons/io5";
import { setCurrentSong } from "../../store/currentSongSlice";
import type { Song } from "../../store/currentSongSlice";

import sampleSongData from "../../utils/sampleSongData.json";
import "./styles/Library.css";

function Library() {
  const [songsList, setSongsList] = useState<Song[]>([]);
  const dispatch = useDispatch();
  useEffect(() => {
    setSongsList([...(sampleSongData as Song[])]);
  }, []);

  const selectSong = (id: string) => {
    const selected = songsList.find((item) => item.id === id);
    if (selected) dispatch(setCurrentSong(selected));
  };
  return (
    <div className="library">
      <section className="library__section">
        <header className="library__section-header">
          <h2 className="library__section-title">Your Library</h2>
          <button type="button" className="library__show-all">
            Show all
          </button>
        </header>
        <div className="library__grid">
          {songsList.map((item) => (
            <article
              key={item.id}
              className="library__card"
              onClick={() => selectSong(item.id)}
            >
              <div className="library__card-image-wrap">
                {item.coverUrl ? (
                  <img
                    src={item.coverUrl}
                    alt=""
                    className="library__card-image"
                  />
                ) : (
                  <div className="library__card-placeholder" aria-hidden="true">
                    <IoMusicalNotes className="library__card-placeholder-icon" />
                  </div>
                )}
              </div>
              <h3 className="library__card-title">{item.title}</h3>
              <p className="library__card-description">
                {item.artist} · {item.album}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Library;
