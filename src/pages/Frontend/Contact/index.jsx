import React from 'react';
import { Form, Input, Button, Card, Row, Col, Typography, message } from 'antd';
import { MailOutlined, PhoneOutlined, EnvironmentOutlined, SendOutlined } from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

const Contact = () => {
  return (
    <main style={{ padding: '80px 0', backgroundColor: '#fcfcfc', minHeight: '90vh' }}>
      <div className="container">
        <Row gutter={[50, 50]} align="middle">
          {/* Contact Info */}
          <Col lg={10} xs={24}>
            <Title level={1} style={{ fontWeight: '800', marginBottom: '20px' }}>Let's Connect</Title>
            <Paragraph style={{ fontSize: '16px', color: '#666', marginBottom: '40px' }}>
              Have any queries regarding Saylani IT courses? Reach out to us and our team will guide you through the process.
            </Paragraph>
            
            <div className="mb-4 d-flex align-items-center">
              <div style={{ width: '45px', height: '45px', background: '#e6f7ff', borderRadius: '12px', display: 'flex', justifyContent: 'center', alignItems: 'center', marginRight: '15px' }}>
                <MailOutlined style={{ color: '#1890ff', fontSize: '20px' }} />
              </div>
              <div>
                <Text type="secondary" style={{ display: 'block', fontSize: '12px' }}>Email Us</Text>
                <Text strong>education@saylaniwelfare.com</Text>
              </div>
            </div>

            <div className="mb-4 d-flex align-items-center">
              <div style={{ width: '45px', height: '45px', background: '#f6ffed', borderRadius: '12px', display: 'flex', justifyContent: 'center', alignItems: 'center', marginRight: '15px' }}>
                <PhoneOutlined style={{ color: '#52c41a', fontSize: '20px' }} />
              </div>
              <div>
                <Text type="secondary" style={{ display: 'block', fontSize: '12px' }}>Call Us</Text>
                <Text strong>021-111-729-526</Text>
              </div>
            </div>
          </Col>

          {/* Contact Form */}
          <Col lg={14} xs={24}>
            <Card style={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 50px rgba(0,0,0,0.05)', padding: '20px' }}>
              <Form layout="vertical" onFinish={() => message.success('Thank you! We will contact you soon.')}>
                <Row gutter={16}>
                  <Col span={12}>
                    <Form.Item label="Full Name" name="name" required><Input size="large" placeholder="Enter your name" style={{ borderRadius: '8px' }} /></Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item label="Email" name="email" required><Input size="large" placeholder="email@example.com" style={{ borderRadius: '8px' }} /></Form.Item>
                  </Col>
                </Row>
                <Form.Item label="Message" name="message"><Input.TextArea rows={4} placeholder="How can we help you?" style={{ borderRadius: '8px' }} /></Form.Item>
                <Button type="primary" size="large" block icon={<SendOutlined />} style={{ height: '50px', borderRadius: '10px', background: '#121212', border: 'none', fontWeight: '600' }}>
                  Send Message
                </Button>
              </Form>
            </Card>
          </Col>
        </Row>
      </div>
    </main>
  );
};

export default Contact;