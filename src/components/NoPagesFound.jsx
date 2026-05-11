import React from "react";
import { Button } from "antd";
import { Link } from "react-router-dom";

const NoPagesFound = () => {
  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center text-center"
      style={{
        height: "100vh",
        background: "linear-gradient(135deg, #f8f9fa, #e9ecef)"
      }}
    >
      {/* 404 Text */}
      <h1
        style={{
          fontSize: "50px",
          fontWeight: "700",
          color: "#C73E1D",
          marginBottom: "10px"
        }}
      >
        404
      </h1>

      {/* Message */}
      <h4 style={{ marginBottom: "10px", fontWeight: "500", color:"#C73E1D" }}>
         Page Not Found
      </h4>

      <p style={{ color: "#6c757d", marginBottom: "20px" }}>
        The page you are looking for doesn’t exist or has been moved.
      </p>

      {/* Button */}
      <Link to="/">
        <Button
          type="primary"
          style={{
            backgroundColor: "#0d6efd",
            border: "none",
            borderRadius: "25px",
            padding: "6px 25px",
            fontWeight: "500"
          }}
        >
          Go Back Home
        </Button>
      </Link>
    </div>
  );
};

export default NoPagesFound;