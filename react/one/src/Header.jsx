import React from 'react'
import { Link } from 'react-router-dom'
import { categoryList } from './Data'

function Header() {
  return (
    <>
      <header className='py-3'>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-3">
              <img className='w-100' src="https://www.onlinekhabar.com/wp-content/themes/onlinekhabar-2021/img/main-logo-new.svg" alt="" />
            </div>
            <div className="col-lg-7 offset-lg-2">
              <img className='w-100' src="https://www.onlinekhabar.com/wp-content/uploads/2025/11/750x85_OK_desktopearpanel-ezgif.com-video-to-gif-converter.gif" alt="" />
            </div>
          </div>
        </div>
      </header>

      <nav className="navbar navbar-expand-lg bg-dark navbar-dark">
        <div className="container">

          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About Us</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/blog"> Blog </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact">Contact Us</Link>
              </li>
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              Categories
                              </a>
                <ul className="dropdown-menu">
                  {categoryList.map((a) => (
                    <li><Link className="dropdown-item" to={`/category/${a.slug}`}>{a.name}</Link></li>
                  ))}
                  
                  </ul>
              </li>
              <li className="nav-item">
                <a className="nav-link disabled" aria-disabled="true">Disabled</a>
              </li>
            </ul>
            <form className="d-flex" role="search">
              <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
              <button className="btn btn-outline-success" type="submit">Search</button>
            </form>
          </div>
        </div>
      </nav>

    </>
  )
}

export default Header