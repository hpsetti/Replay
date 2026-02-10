import { useState } from "react";
import "./styles/Navbar.css";
import { Button } from "@mui/material";
import { RxAvatar } from "react-icons/rx";
import { IoNotificationsOutline } from "react-icons/io5";
import { IoSearchOutline } from "react-icons/io5";

function Navbar() {
  const [userLoggedIn, setUserLoggedIn] = useState(true);
  return (
    <div className="navbar bg-primary-white">
      {!userLoggedIn ? (
        <>
          <div className="navbar__login">
            <Button>
              <RxAvatar />
              Login
            </Button>
          </div>
        </>
      ) : (
        <>
          <div className="navbar__container bg-primary-white">
            <h1 className="navbar__title">Home</h1>
            <div className="navbar__right">
              <button
                type="button"
                className="navbar__icon-btn navbar__icon-btn--bell"
                aria-label="Notifications"
              >
                <IoNotificationsOutline />
                {/* <span className="navbar__badge" aria-hidden="true" /> */}
              </button>
              <div className="navbar__search-wrap">
                <IoSearchOutline
                  className="navbar__search-icon"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  className="navbar__search"
                  placeholder="Search"
                  aria-label="Search"
                />
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Navbar;
