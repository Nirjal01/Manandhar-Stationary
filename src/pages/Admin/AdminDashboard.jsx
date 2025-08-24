import { useState, useEffect } from "react";
import {
  Row,
  Col,
  Card,
  Statistic,
  Table,
  Tag,
  Spin,
  Typography,
} from "antd";
import {
  ShoppingOutlined,
  UserOutlined,
  DollarOutlined,
  ShoppingCartOutlined,
} from "@ant-design/icons";
import {
  fetchProducts,
  fetchUsers,
  fetchOrders,
} from "../../services/api";

const { Title } = Typography;

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setLoading(true);
        const [productsData, usersData, ordersData] = await Promise.all([
          fetchProducts(),
          fetchUsers(),
          fetchOrders(),
        ]);
        setProducts(productsData);
        setUsers(usersData);
        setOrders(ordersData || []);
        setLoading(false);
      } catch (err) {
        console.error("Error loading dashboard data:", err);
        setError("Failed to load dashboard data. Please try again later.");
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  const calculateTotalRevenue = () => {
    if (!orders?.length) return 0;
    return orders.reduce((total, order) => {
      if (order.total) return total + Number(order.total);
      if (order.items?.length) {
        const orderTotal = order.items.reduce(
          (sum, item) =>
            sum + Number(item.price) * Number(item.quantity),
          0
        );
        return total + orderTotal;
      }
      return total;
    }, 0);
  };

  const orderColumns = [
    {
      title: "Order ID",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "Customer",
      dataIndex: "customerName",
      key: "customerName",
      render: (_, record) =>
        record.customerName || record.customerEmail || "Anonymous",
    },
    {
      title: "Date",
      dataIndex: "orderDate",
      key: "orderDate",
      render: (date) => new Date(date).toLocaleDateString(),
    },
    {
      title: "Amount",
      key: "amount",
      render: (_, record) => {
        const amount =
          record.total ||
          record.items?.reduce(
            (sum, item) =>
              sum + Number(item.price) * Number(item.quantity),
            0
          ) ||
          0;
        return `Nrs. ${amount.toFixed(2)}`;
      },
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => {
        let color = "geekblue";
        if (status === "completed") color = "green";
        if (status === "pending") color = "orange";
        if (status === "cancelled") color = "volcano";
        return (
          <Tag color={color} style={{ fontWeight: 500 }}>
            {status?.toUpperCase() || "PROCESSING"}
          </Tag>
        );
      },
    },
  ];

  if (error) {
    return (
      <div className="error-message">
        <strong>Error:</strong> {error}
      </div>
    );
  }

  return (
    <div className="admin-dashboard" style={{ padding: "2rem 1rem" }}>
      {loading ? (
        <div className="loading-container">
          <Spin size="large" />
          <p>Loading dashboard data...</p>
        </div>
      ) : (
        <>
          <Title level={3} style={{ color: "#6f4e37", marginBottom: "1.5rem" }}>
            Admin Dashboard
          </Title>

          <Row gutter={[16, 16]} className="dashboard-stats">
            <Col xs={24} sm={12} md={6}>
              <Card className="stat-card" bordered={false}>
                <Statistic
                  title=" Items"
                  value={products.length}
                  prefix={<ShoppingOutlined />}
                  valueStyle={{ color: "#6f4e37" }}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <Card className="stat-card" bordered={false}>
                <Statistic
                  title="Total Orders"
                  value={orders.length}
                  prefix={<ShoppingCartOutlined />}
                  valueStyle={{ color: "#6f4e37" }}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <Card className="stat-card" bordered={false}>
                <Statistic
                  title="Total Customers"
                  value={users.length}
                  prefix={<UserOutlined />}
                  valueStyle={{ color: "#6f4e37" }}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <Card className="stat-card" bordered={false}>
                <Statistic
                  title="Total Earning"
                  value={calculateTotalRevenue()}
                  prefix={<DollarOutlined />}
                  suffix="Nrs"
                  precision={2}
                  valueStyle={{ color: "#7a6352ff" }}
                />
              </Card>
            </Col>
          </Row>

          <Card
            title="Recent Orders"
            className="recent-orders-card"
            bordered={false}
          >
            <Table
              columns={orderColumns}
              dataSource={orders.slice(0, 5)}
              rowKey="id"
              pagination={false}
            />
          </Card>
        </>
      )}
    </div>
  );
};

export default AdminDashboard;
