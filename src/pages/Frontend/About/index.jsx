import { Row, Col, Typography, Statistic } from 'antd';
import { UsergroupAddOutlined, TrophyOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;

const About = () => (
  <main className="container py-5 mt-5">
    <Row align="middle" gutter={[60, 40]}>
      {/* Left Content Side */}
      <Col lg={12} xs={24}>
        <h6 style={{ color: '#1890ff', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '2px' }}>
          Since 1999
        </h6>
        <Title level={1} style={{ fontWeight: '850', fontSize: '42px', letterSpacing: '-1px' }}>
          Transforming Lives Through <span style={{ color: '#1890ff' }}>IT Education</span>
        </Title>
        <Paragraph style={{ fontSize: '17px', color: '#555', lineHeight: '1.8' }}>
          Saylani Welfare International Trust is Pakistan's largest NGO providing world-class IT training completely free of cost. Our goal is to empower 1 million developers by 2030 through modern technology stacks.
        </Paragraph>

        <Row gutter={16} className="mt-4">
          <Col span={12}>
            <Statistic
              title="Active Students"
              value={50000}
              prefix={<UsergroupAddOutlined style={{ color: '#1890ff' }} />}
              suffix="+"
            />
          </Col>
          <Col span={12}>
            <Statistic
              title="Hired Graduates"
              value={15000}
              prefix={<TrophyOutlined style={{ color: '#52c41a' }} />}
              suffix="+"
            />
          </Col>
        </Row>
      </Col>

      {/* Right Image Side */}
      <Col lg={12} xs={24}>
        <div style={{
          position: 'relative',
          borderRadius: '30px',
          overflow: 'hidden',
          border: '1px solid #eee',
          backgroundColor: '#f8f9fa' // Agar image contain ho toh side me bura na lage
        }}>
          <img
            src="https://www.saylanimit.com/_next/image?url=%2Fassets%2Fstudent_hackethon.jpg&w=1080&q=75"
            alt="Saylani IT Students"
            style={{
              width: '100%',
              height: 'auto', // Height ko auto karein taake image poori dikhe
              display: 'block',
              maxHeight: '500px', // Bohot zyada lambi na ho jaye
              objectFit: 'contain' // Image crop nahi hogi, poori fit hogi
            }}
          />

          {/* Subtle Overlay sirf bottom par */}
          <div style={{
            position: 'absolute',
            bottom: 0, left: 0, width: '100%', height: '30%',
            pointerEvents: 'none'
          }} />
        </div>
      </Col>
    </Row>
  </main>
);

export default About;