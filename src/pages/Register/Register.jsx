import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Form, Input, Button, Typography, Alert } from "antd";
import { BookOutlined, LockOutlined, MailOutlined } from "@ant-design/icons";
import { registerUser, checkEmailExists } from "../../services/api";

const { Title, Text } = Typography;

const Register = () => {
  const [form] = Form.useForm();
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [registrationError, setRegistrationError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleFinish = async (values) => {
    setLoading(true);
    setRegistrationError("");

    const { email, password } = values;

    try {
      const emailExists = await checkEmailExists(email);
      if (emailExists) {
        setRegistrationError("Email already in use");
        setLoading(false);
        return;
      }

      const userData = {
        email,
        password,
        createdAt: new Date().toISOString(),
      };

      await registerUser(userData);
      setRegistrationSuccess(true);

      form.resetFields();

      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      console.error("Registration error:", err);
      setRegistrationError("Failed to register. Please try again later.");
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
          maxWidth: "450px",
          width: "100%",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
        }}
      >
        <Title level={2} style={{ color: "#6f4e37", textAlign: "center" }}>
          <BookOutlined /> Register
        </Title>

        {registrationSuccess && (
          <Alert
            type="success"
            message="Registration successful! Redirecting to login..."
            showIcon
            style={{ marginBottom: 20 }}
          />
        )}

        {registrationError && (
          <Alert
            type="error"
            message={registrationError}
            showIcon
            style={{ marginBottom: 20 }}
          />
        )}

        <Form
          layout="vertical"
          form={form}
          name="register_form"
          onFinish={handleFinish}
          requiredMark={false}
        >
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Please enter your email!" },
              { type: "email", message: "Please enter a valid email!" },
            ]}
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
              { required: true, message: "Please enter a password!" },
              { min: 6, message: "Password must be at least 6 characters!" },
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Create password"
              size="large"
            />
          </Form.Item>

          <Form.Item
            label="Confirm Password"
            name="confirmPassword"
            dependencies={["password"]}
            rules={[
              { required: true, message: "Please confirm your password!" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("password") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject("Passwords do not match!");
                },
              }),
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Re-enter password"
              size="large"
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              block
              size="large"
              loading={loading}
              style={{
                backgroundColor: "#6f4e37",
                borderColor: "#6f4e37",
              }}
            >
              {loading ? "Registering..." : "Register"}
            </Button>
          </Form.Item>
        </Form>

        <div style={{ textAlign: "center", marginTop: 16 }}>
          <Text>Already have an account? </Text>
          <Link to="/login">
            <Text strong style={{ color: "#6f4e37" }}>
              Login now
            </Text>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
