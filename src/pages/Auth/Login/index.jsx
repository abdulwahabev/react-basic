import React, { useState } from 'react';
import { Form, Input, Button, Typography } from 'antd';
import {
  MailOutlined,
  LockOutlined
} from '@ant-design/icons';

import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';

const { Title, Text } = Typography;
const { Item } = Form;

const initialState = {
  email: "",
  password: ""
};

const Login = () => {

  const [state, setState] = useState(initialState);

  const navigate = useNavigate();

  const { setState: setAuthState } = useAuth();

  const handleChange = e => {

    setState(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = () => {

    const { email, password } = state;

    if (!email) {
      return window.toastify(
        "Email is required!",
        "error"
      );
    }

    if (!password) {
      return window.toastify(
        "Password is required!",
        "error"
      );
    }

    // GET USERS
    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    // FIND USER
    const user = users.find(
      u => u.email === email
    );

    if (!user) {
      return window.toastify(
        "User not found!",
        "error"
      );
    }

    // CHECK PASSWORD
    if (user.password !== password) {
      return window.toastify(
        "Invalid credentials!",
        "error"
      );
    }

    // SAVE CURRENT USER
    localStorage.setItem(
      "user",
      JSON.stringify(user)
    );

    // UPDATE CONTEXT
    setAuthState({
      isAuth: true,
      user
    });

    window.toastify(
      `Welcome ${user.fullname}`,
      "success"
    );

    navigate("/dashboard");
  };

  return (

    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f8faff'
      }}
    >

      <div
        style={{
          width: '100%',
          maxWidth: '380px',
          padding: '40px',
          borderRadius: "20px",
          backgroundColor: '#fff',
          boxShadow: '0 4px 15px rgba(0,0,0,0.05)'
        }}
      >

        <div
          style={{
            textAlign: 'center',
            marginBottom: '24px'
          }}
        >

          <Title level={1}>
            Login
          </Title>

          <Text type="secondary">
            Enter your credentials
          </Text>

        </div>

        <Form
          layout="vertical"
          onFinish={handleSubmit}
        >

          <Item
            label={<Text strong>EMAIL ADDRESS</Text>}
            required
          >

            <Input
              size="large"
              name="email"
              value={state.email}
              placeholder="name@gmail.com"
              prefix={<MailOutlined />}
              onChange={handleChange}
            />

          </Item>

          <Item
            label={<Text strong>PASSWORD</Text>}
            required
          >

            <Input.Password
              size="large"
              name="password"
              value={state.password}
              placeholder="••••••••"
              prefix={<LockOutlined />}
              onChange={handleChange}
            />

          </Item>

          <Button
            type="primary"
            block
            size="large"
            htmlType="submit"
          >
            Sign In
          </Button>

        </Form>

        <div
          style={{
            textAlign: 'center',
            marginTop: '24px'
          }}
        >

          <Text type="secondary">
            Don't have account?
          </Text>

          <Link
            to="/auth/register"
            style={{
              fontWeight: '700',
              marginLeft: "5px"
            }}
          >
            Register
          </Link>

        </div>

      </div>

    </div>
  );
};

export default Login;