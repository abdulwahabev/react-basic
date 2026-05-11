import React, { useState } from 'react';
import { Form, Input, Button, Typography } from 'antd';
import { MailOutlined, LockOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';

const { Title, Text } = Typography;
const { Item } = Form;

const initialState = { email: "", password: "" };

const Login = () => {

  const [state, setState] = useState(initialState);

  const navigate = useNavigate();

  const handleChange = e => setState(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = () => {

    const { email, password } = state;

    if (!email) return window.toastify("Email is required!", "error");
    if (!password) return window.toastify("Password is required!", "error");

    const users = JSON.parse(localStorage.getItem('users')) || [];

    const user = users.find(u => u.email === email);

    if (!user) { return window.toastify("User not found! Please register first.", "error"); }

    if (user.password === password) {
      window.toastify(`Welcome back, ${user.fullname}!`, "success");

      console.log("Login Successful:", user);

      navigate("/");
    } else {
      window.toastify("Invalid credentials", "error");
    }
  };

  return (

    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8faff' }}>

      <div style={{ width: '100%', maxWidth: '380px', padding: '40px', borderRadius: "20px", backgroundColor: '#fff', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>

        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <Title level={1} style={{ fontWeight: '700', letterSpacing: '-2px', marginBottom: '5px' }}>Login</Title>
          <Text type="secondary" style={{ fontSize: '15px' }}>Enter your credentials to access portal</Text>
        </div>

        <Form layout="vertical">

          <Item label={<Text strong style={{ fontSize: '16px' }}>EMAIL ADDRESS</Text>} required>
            <Input size="large" name="email" value={state.email} placeholder="name@gmail.com" onChange={handleChange} prefix={<MailOutlined style={{ color: '#ccc' }} />} style={{ borderRadius: '6px', padding: '10px' }} />
          </Item>

          <Item label={<Text strong style={{ fontSize: '16px' }}>PASSWORD</Text>} required>
            <Input.Password size="large" name="password" value={state.password} placeholder="••••••••" onChange={handleChange} prefix={<LockOutlined style={{ color: '#ccc' }} />} style={{ borderRadius: '6px', padding: '10px' }}/>
          </Item>

          <Button type="primary" block size="large" onClick={handleSubmit} htmlType='submit'
            style={{ height: '50px', borderRadius: '12px', background: '#000', border: 'none', fontWeight: '600', marginTop: '10px', boxShadow: 'none' }}>
            Sign In
          </Button>

        </Form>

        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <Text type="secondary">Don't have account? </Text>
          <Link to="/auth/register" style={{ fontWeight: '700', color: '#1a1a1a' }}>
            Join SMIT
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Login;