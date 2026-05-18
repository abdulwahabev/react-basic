import React from 'react';
import { Card, Typography, Row, Col } from 'antd';
import { useAuth } from '../../../context/AuthContext';

const { Title, Text } = Typography;

const Home = () => {

    const { user } = useAuth();

    return (

        <div
            style={{
                minHeight: "100vh",
                background: "#f5f7fb",
                padding: "40px 20px"
            }}
        >

            <div className="container">

                {/* Welcome Card */}
                <Card
                    style={{
                        borderRadius: "20px",
                        marginBottom: "25px",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.06)"
                    }}
                >

                    <Title level={2} style={{ marginBottom: "5px" }}>
                        Welcome to Dashboard 👋
                    </Title>

                    <Text type="secondary" style={{ fontSize: "16px" }}>
                        Hello <strong>{user?.fullname}</strong>, welcome back to your portal.
                    </Text>

                </Card>

            </div>

        </div>
    );
};

export default Home;