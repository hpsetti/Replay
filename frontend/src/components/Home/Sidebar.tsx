import sampleData from "../../utils/sampleSongData.json";
import { RxAvatar } from "react-icons/rx";
import { FiMusic } from "react-icons/fi";
import { GoHome } from "react-icons/go";
import { IoSettingsOutline } from "react-icons/io5";
import { IoIosHeartEmpty } from "react-icons/io";
import "./styles/Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__top">
        {/* <div className="sidebar__brand"></div> */}
        <button type="button" className="sidebar__action">
          <GoHome /> <span>Home</span>
        </button>
        <button type="button" className="sidebar__action">
          <FiMusic /> <span>Your Library</span>
        </button>
        <button type="button" className="sidebar__action">
          <IoIosHeartEmpty /> <span>Favorites</span>
        </button>
      </div>

      <div className="sidebar__bottom">
        <button type="button" className="sidebar__action">
          <IoSettingsOutline /> <span>Settings</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
