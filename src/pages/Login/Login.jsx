import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Form, Input, Button, Typography, Alert } from "antd";
import { BookOutlined, LockOutlined, MailOutlined } from "@ant-design/icons";
import { loginUser } from "../../services/api";
import { saveUserSession, isLoggedIn, isAdmin } from "../../services/auth";

const { Title, Text } = Typography;

const Login = () => {
  const [loginError, setLoginError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoggedIn()) {
      navigate(isAdmin() ? "/admin" : "/");
    }
  }, [navigate]);

  const onFinish = async ({ email, password }) => {
    setLoading(true);
    setLoginError("");

    try {
      const userData = await loginUser(email, password);
      saveUserSession(userData);

navigate(userData.role?.trim().toLowerCase() === "admin" ? "/admin" : "/");
    } catch (error) {
      if (error.message === "User not found") {
        setLoginError("No account found with this email");
      } else if (error.message === "Invalid password") {
        setLoginError("Incorrect password");
      } else {
        setLoginError("Failed to login. Please try again later.");
      }
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f6f0e4",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "2rem",
      }}
    >
      <div
        style={{
          background: "#fffaf3",
          borderRadius: "12px",
          padding: "40px",
          maxWidth: "400px",
          width: "100%",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
        }}
      >
        <Title level={2} style={{ color: "#6f4e37", textAlign: "center" }}>
          <BookOutlined /> Login
        </Title>

        {loginError && (
          <Alert
            message={loginError}
            type="error"
            showIcon
            style={{ marginBottom: 20 }}
          />
        )}

        <Form
          layout="vertical"
          name="login_form"
          onFinish={onFinish}
          requiredMark={false}
        >
          <Form.Item
            label="Email"
            name="email"
            rules={[{ required: true, message: "Please enter your email!" }]}
          >
            <Input
              prefix={<MailOutlined />}
              placeholder="Enter your email"
              size="large"
            />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[
              { required: true, message: "Please enter your password!" },
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Enter your password"
              size="large"
            />
          </Form.Item>

          <div style={{ textAlign: "right", marginBottom: 20 }}>
            <Link to="/forgot-password">
              <Text type="secondary">Forgot password?</Text>
            </Link>
          </div>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              loading={loading}
              style={{
                backgroundColor: "#6f4e37",
                borderColor: "#6f4e37",
              }}
            >
              {loading ? "Logging in..." : "Login"}
            </Button>
          </Form.Item>
        </Form>

        <div style={{ textAlign: "center", marginTop: 16 }}>
          <Text>Not a member? </Text>
          <Link to="/register">
            <Text strong style={{ color: "#6f4e37" }}>
              Signup now
            </Text>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
