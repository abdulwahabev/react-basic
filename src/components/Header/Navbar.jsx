import React from 'react';
import { Button, Space } from 'antd';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {

    const {
        isAuth,
        handleLogout
    } = useAuth();

    return (

        <nav className="navbar navbar-expand-lg bg-primary navbar-dark">

            <div className="container">

                {/* LOGO */}
                <Link
                    className="navbar-brand fw-bold"
                    to="/"
                >
                    MyApp
                </Link>

                {/* TOGGLE */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* MENU */}
                <div
                    className="collapse navbar-collapse"
                    id="navbarSupportedContent"
                >

                    {/* LEFT LINKS */}
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">

                        <li className="nav-item">
                            <Link
                                className="nav-link active"
                                to="/"
                            >
                                Home
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link
                                className="nav-link active"
                                to="/about"
                            >
                                About
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link
                                className="nav-link active"
                                to="/contact"
                            >
                                Contact
                            </Link>
                        </li>

                    </ul>

                    {/* RIGHT SIDE */}
                    <div className="d-flex align-items-center gap-3">

                        {isAuth ? (

                            <Space size="middle">

                                <Link to="/dashboard">

                                    <Button
                                        style={{
                                            backgroundColor: "#198754",
                                            borderColor: "#198754",
                                            color: "#fff",
                                            fontWeight: "600"
                                        }}
                                    >
                                        Dashboard
                                    </Button>

                                </Link>

                                <Button
                                    danger
                                    onClick={handleLogout}
                                >
                                    Logout
                                </Button>

                            </Space>

                        ) : (

                            <Space size="middle">

                                <Link to="/auth/register">

                                    <Button type="primary">
                                        Register
                                    </Button>

                                </Link>

                                <Link to="/auth/login">

                                    <Button>
                                        Login
                                    </Button>

                                </Link>

                            </Space>

                        )}

                    </div>

                </div>

            </div>

        </nav>
    );
};

export default Navbar;