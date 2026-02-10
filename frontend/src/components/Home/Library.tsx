import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setCurrentSong } from "../../store/currentSongSlice";

import sampleSongData from "../../utils/sampleSongData.json";
import "./styles/Library.css";

function Library() {
  const [songsList, setSongsList] = useState([]);
  // const [currentSong, setCurrentSong] = useState();
  const dispatch = useDispatch();
  useEffect(() => {
    setTimeout(() => {
      setSongsList([...sampleSongData]);
    }, 5000);
  }, [songsList]);

  const selectSong = (id) => {
    const selected = songsList.find((item) => item.id === id);
    // setCurrentSong(selected);
    dispatch(setCurrentSong(selected));
    console.log(selected);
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
                <img
                  src={item.coverUrl}
                  alt=""
                  className="library__card-image"
                />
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
