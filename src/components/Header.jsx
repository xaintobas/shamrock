import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <>
      <header>
        <div className="container">
          <div className="flex">
            <Link>
              <span>ShamRock Hotel</span>
            </Link>

            <nav>
              <li>Hi</li>
            </nav>

            <div className="button">
              <Link>
                <span>Book Now</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}

        <div className="absolute">
          <div className="flex">
            <Link>
              <span>Book Now</span>
            </Link>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
