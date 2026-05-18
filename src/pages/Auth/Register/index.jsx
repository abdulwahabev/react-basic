import React, { useState } from 'react';
import { Card, Form, Input, Button, Typography } from 'antd';
import { UserOutlined, MailOutlined, LockOutlined } from '@ant-design/icons';

import { Link, useNavigate } from 'react-router-dom';
import { getRandomId } from '@/config/global';

const { Title, Text } = Typography;
const { Item } = Form;

const initialState = { fullname: "", email: "", password: "", confirmPassword: "" };

const Register = () => {

  const [state, setState] = useState(initialState);
  const [isAppLoading, setIsAppLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = e => {
    setState(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = () => {

    let { fullname, email, password, confirmPassword } = state;

    fullname = fullname.trim();

    if (fullname.length < 3) {
      return window.toastify("Name must be at least 3 characters", "error");
    }

    if (!email) {
      return window.toastify("Email is required!", "error");
    }

    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      return window.toastify("Please enter valid email!", "error");
    }

    if (password.length < 6) {
      return window.toastify("Password must be 6 characters!", "error");
    }

    if (password !== confirmPassword) {
      return window.toastify("Passwords do not match!", "error");
    }

    setIsAppLoading(true);

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const isExist = users.find(user => user.email === email);

    if (isExist) {

      setIsAppLoading(false);

      return window.toastify("Email already registered!", "error");
    }

    const newUser = { uid: getRandomId(), fullname, email, password };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    window.toastify("Account created successfully!", "success");

    setTimeout(() => {
      setIsAppLoading(false);
    }, 500);

    setState(initialState);

    navigate("/auth/login");
  };

  return (

    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8faff', padding: '40px 20px' }}>

      <Card variant="none" style={{ width: '100%', maxWidth: '480px', borderRadius: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>

        <div style={{ textAlign: 'center', marginBottom: '24px' }}>

          <Title level={2} style={{ color: "#192A51", fontWeight: '700', margin: 0 }}>
            Create Account
          </Title>

          <Text type="secondary">
            Join SMIT & start your tech career.
          </Text>

        </div>

        <Form layout="vertical" onFinish={handleSubmit}>

          <Item label={<Text strong>FULL NAME</Text>} required>

            <Input size="large" name="fullname" value={state.fullname} placeholder="Enter your name" prefix={<UserOutlined />} onChange={handleChange} />

          </Item>

          <Item label={<Text strong>EMAIL ADDRESS</Text>} required>

            <Input size="large" name="email" value={state.email} placeholder="name@gmail.com" prefix={<MailOutlined />} onChange={handleChange} />

          </Item>

          <Item label={<Text strong>PASSWORD</Text>} required>

            <Input.Password size="large" name="password" value={state.password} placeholder="Minimum six characters" prefix={<LockOutlined />} onChange={handleChange} />

          </Item>

          <Item label={<Text strong>CONFIRM PASSWORD</Text>} required>

            <Input.Password size="large" name="confirmPassword" value={state.confirmPassword} placeholder="Confirm password" prefix={<LockOutlined />} onChange={handleChange} />

          </Item>

          <Button type="primary" block size="large" htmlType="submit" loading={isAppLoading}>
            Get Started
          </Button>

        </Form>

        <div style={{ textAlign: 'center', marginTop: '20px' }}>

          <Text type="secondary">
            Already have an account?
          </Text>

          <Link to="/auth/login" style={{ fontWeight: '700', marginLeft: "5px" }} >
            Sign In
          </Link>

        </div>

      </Card>

    </div>
  );
};

export default Register;