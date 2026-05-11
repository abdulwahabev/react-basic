import { Button, Space } from 'antd'
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg bg-primary navbar-dark">
            <div className="container">

                {/* Logo */}
                <Link className="navbar-brand fw-bold" to="/" style={{ letterSpacing: "1px" }} >
                    MyApp
                </Link>

                {/* Toggle */}
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Menu */}
                <div className="collapse navbar-collapse" id="navbarSupportedContent">

                    {/* Left Links */}
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link className="nav-link fw-semibold active" to="/">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link fw-semibold active" to="/about">About</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link fw-semibold active" to="/contact">Contact</Link>
                        </li>
                    </ul>

                    {/* Right Buttons */}
                    <div className="d-flex align-items-center">
                        <Space size="middle">

                            <Link to="/auth/register">
                                <Button
                                    style={{
                                        backgroundColor: "#198754",
                                        border: "2px solid #198754",
                                        color: "#fff",
                                        borderRadius: "10px",
                                        padding: "5px 18px",
                                        fontWeight: "600",
                                        transition: "all 0.3s",
                                        boxShadow: "none"
                                    }}
                                    // Logic: Background becomes transparent, Text becomes Green
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.backgroundColor = "transparent";
                                        e.currentTarget.style.color = "#198754";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.backgroundColor = "#198754";
                                        e.currentTarget.style.color = "#fff";
                                    }}
                                >
                                    Register
                                </Button>
                            </Link>

                            <Link to="/auth/login">
                                <Button
                                    style={{
                                        backgroundColor: "transparent",
                                        border: "2px solid #fff",
                                        color: "#fff",
                                        borderRadius: "10px",
                                        padding: "5px 18px",
                                        fontWeight: "600",
                                        transition: "all 0.3s",
                                        boxShadow: "none"
                                    }}
                                    // Logic: Background becomes White, Text becomes Navy/Dark
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.backgroundColor = "#fff";
                                        e.currentTarget.style.color = "#192A51";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.backgroundColor = "transparent";
                                        e.currentTarget.style.color = "#fff";
                                    }}
                                >
                                    Login
                                </Button>
                            </Link>

                        </Space>
                    </div>

                </div>
            </div>
        </nav>
    )
}

export default Navbar