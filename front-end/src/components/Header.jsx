import React from 'react'
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <>
    {/* Bootstrap Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">MyApp</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              {/* <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
              </li> */}
               <li className="nav-item">
                <Link className="nav-link" to="/insert">insert</Link>
              </li>
               <li className="nav-item">
                <Link className="nav-link" to="/display">display</Link>
              </li>
               <li className="nav-item">
                <Link className="nav-link" to="/update">update</Link>
              </li>
               <li className="nav-item">
                <Link className="nav-link" to="/search">search</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact">Contact</Link>
              </li>
              
              {/* Add more links here */}
            </ul>
          </div>
        </div>
      </nav>
      </>
  )
}

export default Header;