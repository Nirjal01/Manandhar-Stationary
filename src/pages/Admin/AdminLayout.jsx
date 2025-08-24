import { useState } from "react";
import { Layout, Menu, theme, Button } from "antd";
import {
  MenuUnfoldOutlined,
  MenuFoldOutlined,
  DashboardOutlined,
  ShoppingOutlined,
  ShoppingCartOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import { logoutUser } from "../../services/auth";
import "./admin.css";

const { Header, Sider, Content } = Layout;

const AdminLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  const getSelectedKey = () => {
    const path = location.pathname;
    if (path === "/admin") return ["dashboard"];
    if (path.includes("/admin/products")) return ["products"];
    if (path.includes("/admin/orders")) return ["orders"];
    return ["dashboard"];
  };

  return (
    <Layout className="admin-layout">
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        width={240}
        style={{
          backgroundColor: "#3b2f2f",
        }}
      >
        <div className="admin-logo" style={{ color: "#fff7ec", fontSize: 20 }}>
          {collapsed ? "📓" : "MS Admin"}
        </div>

        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={["dashboard"]}
          selectedKeys={getSelectedKey()}
          style={{ backgroundColor: "#3b2f2f" }}
          items={[
            {
              key: "dashboard",
              icon: <DashboardOutlined />,
              label: <Link to="/admin">Dashboard</Link>,
            },
            {
              key: "products",
              icon: <ShoppingOutlined />,
              label: <Link to="/admin/products">Products</Link>,
            },
            {
              key: "orders",
              icon: <ShoppingCartOutlined />,
              label: <Link to="/admin/orders">Orders</Link>,
            },
          ]}
        />

        <div className="sidebar-footer">
          <Button
            type="text"
            icon={<LogoutOutlined />}
            onClick={handleLogout}
            style={{
              width: "100%",
              color: "#fff7ec",
              borderTop: "1px solid rgba(255,255,255,0.1)",
              marginTop: "auto",
            }}
            className="logout-button"
          >
            {!collapsed && "Logout"}
          </Button>
        </div>
      </Sider>

      <Layout>
        <Header
          style={{
            padding: 0,
            background: "#f5f0eb",
            boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
          }}
          className="admin-header"
        >
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            className="trigger-button"
            style={{ fontSize: 18, marginLeft: 16 }}
          />
          <div className="header-title" style={{ fontSize: 18, marginLeft: 20 }}>
            {location.pathname === "/admin" && "Dashboard"}
            {location.pathname === "/admin/products" && "Product Management"}
            {location.pathname === "/admin/orders" && "Order Management"}
          </div>
        </Header>

        <Content
          style={{
            margin: "24px 16px",
            padding: 24,
            minHeight: 280,
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default AdminLayout;
