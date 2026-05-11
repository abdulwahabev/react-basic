import React, { useState } from 'react';
import { Card, Form, Input, Button, Typography } from 'antd';
import { UserOutlined, MailOutlined, LockOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import {getRandomId} from '@/config/global';

const { Title, Text } = Typography;
const { Item } = Form;

const initialState = { fullname: "", email: "", password: "", confirmPassword: "" };

const Register = () => {

  const [state, setState] = useState(initialState);

  const handleChange = e => setState(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const navigate = useNavigate()

  const handleSubmit = () => {

    let { fullname, email, password, confirmPassword } = state;

    fullname = fullname.trim();

    if (fullname.length < 3) return window.toastify("Name must be at least 3 characters", "error");

    if (!email) return window.toastify("Email is required!", "error");

    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) return window.toastify("Please enter a valid email address!", "error");

    if (password.length < 6) return window.toastify("Password must be at least 6 characters!", "error");

    if (password !== confirmPassword) return window.toastify("Passwords do not match!", "error");

    const users = JSON.parse(localStorage.getItem('users')) || [];

    const isExist = users.find(user => user.email === email);
    if (isExist) return window.toastify("Email already registered!", "error");

    const newUser = { id: getRandomId(), fullname, email, password };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    window.toastify("Account created successfully!", "success");
    console.log("New User Added:", newUser);

    setState(initialState);

    navigate("/auth/login")

  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8faff', padding: '40px 20px' }}>
      <Card variant="none" style={{ width: '100%', maxWidth: '480px', borderRadius: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }} >

        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <Title level={2} style={{ color: "#192A51", fontWeight: '700', margin: 0, letterSpacing: '-1px' }}>
            Create Account
          </Title>
          <Text type="secondary" style={{ fontSize: '15px' }}>
            Join SMIT & start your tech career.
          </Text>
        </div>

        <Form layout="vertical" onFinish={handleSubmit}>

          <Item label={<Text strong style={{ fontSize: '16px' }}>FULL NAME</Text>} required>
            <Input size="large" name="fullname" value={state.fullname} prefix={<UserOutlined style={{ color: '#bfbfbf', marginRight: '8px' }} />} placeholder="Enter your name" style={{ borderRadius: '10px', padding: '10px' }} onChange={handleChange} />
          </Item>

          <Item label={<Text strong style={{ fontSize: '16px' }}>EMAIL ADDRESS</Text>} required>
            <Input size="large" name="email" value={state.email} prefix={<MailOutlined style={{ color: '#bfbfbf', marginRight: '8px' }} />} placeholder="name@gmail.com" style={{ borderRadius: '10px', padding: '10px' }} onChange={handleChange} />
          </Item>

          <Item label={<Text strong style={{ fontSize: '16px' }}>PASSWORD</Text>} required>
            <Input.Password size="large" name="password" value={state.password} prefix={<LockOutlined style={{ color: '#bfbfbf', marginRight: '8px' }} />} placeholder="Minimum six characters" style={{ borderRadius: '10px', padding: '10px' }} onChange={handleChange} />
          </Item>

          <Item label={<Text strong style={{ fontSize: '16px' }}> CONFIRM PASSWORD</Text>} required>
            <Input.Password size="large" name="confirmPassword" value={state.confirmPassword} placeholder="Again Password"
              prefix={<LockOutlined style={{ color: '#bfbfbf', marginRight: '8px' }} />}
              style={{ borderRadius: '10px', padding: '10px' }} onChange={handleChange} />
          </Item>

          <Button type="primary" block size="large" htmlType='submit'
            style={{ height: '52px', borderRadius: '12px', fontWeight: '700', fontSize: '16px', background: '#192A51', border: 'none', marginTop: '10px' }}>
            Get Started
          </Button>

        </Form>

        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <Text type="secondary">Already an account? </Text>
          <Link to="/auth/login" style={{ fontWeight: '700', color: '#192A51' }}>
            Sign In
          </Link>
        </div>

      </Card>
    </div>
  );
};

export default Register;