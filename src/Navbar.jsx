import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-danger bg-danger mb-4">
            <div className="container-fluid">
                <Link className="navbar-brand" to="/">My App</Link>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav">
            <li className="nav-item">
                <Link className="nav-link" to="/">Welcome</Link>
    </li>
                <li className="nav-item">
                    <Link className="nav-link" to="/about">About</Link>
                </li>
                <li className="nav-item">
                    <Link className="nav-link" to="/students">Student List</Link>
                </li>
                <li className="nav-item">
                    <Link className="nav-link" to="/counter">Counter</Link>
                </li>
                <li className="nav-item">
                    <Link className="nav-link" to="/notification">Notification</Link>
                </li>
                <li className="nav-item">
                    <Link className="nav-link" to="/registration">Registration</Link>
                </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;