import { Button, Card, Row, Col, Typography, Space } from "antd";
import { RocketOutlined, CodeOutlined, GlobalOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;

const Home = () => {
  
  const cardStyle = {
    borderRadius: '16px',
    border: '1px solid #f0f0f0',
    boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
    height: '100%',
    transition: 'transform 0.3s ease'
  };

  return (
    <main style={{ background: '#fcfcfc', minHeight: '100vh', padding: '80px 0' }}>
      <div className="container">
        {/* Hero Section */}
        <div className="text-center mb-5 pb-5">
          <Title level={1} style={{ fontSize: '50px', fontWeight: '800', letterSpacing: '-1.5px' }}>
            Elevate Your Career with <br />
            <span style={{ color: '#1890ff' }}>Saylani IT Training</span>
          </Title>
          <Paragraph style={{ fontSize: '18px', color: '#666', maxWidth: '700px', margin: '20px auto' }}>
            Become part of Pakistan's largest IT ecosystem. Learn from industry experts and get hands-on experience with modern tech stacks.
          </Paragraph>
          <Button 
            type="primary" 
            size="large" 
            style={{ height: '50px', padding: '0 40px', borderRadius: '8px', fontWeight: '600', background: '#121212', border: 'none' }}
          >
            Explore Courses
          </Button>
        </div>

        {/* Cards Section */}
        <Row gutter={[32, 32]}>
          {[
            { title: "Web Development", icon: <CodeOutlined />, text: "Master MERN Stack, Next.js, and Cloud Native technologies." },
            { title: "App Development", icon: <RocketOutlined />, text: "Build high-performance Android/iOS apps with React Native & Flutter." },
            { title: "Freelancing", icon: <GlobalOutlined />, text: "Learn to win international projects on Upwork and Fiverr like a pro." }
          ].map((item, index) => (
            <Col xs={24} md={8} key={index}>
              <Card 
                style={cardStyle} 
                className="premium-card"
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ fontSize: '32px', color: '#1890ff', marginBottom: '15px' }}>{item.icon}</div>
                <h4 style={{ fontWeight: '700' }}>{item.title}</h4>
                <p style={{ color: '#8c8c8c' }}>{item.text}</p>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </main>
  );
};

export default Home;