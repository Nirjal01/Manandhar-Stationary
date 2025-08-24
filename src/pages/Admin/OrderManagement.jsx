"use client";

import { useState, useEffect } from "react";
import {
  Table,
  Button,
  Tag,
  Space,
  Modal,
  Descriptions,
  Select,
  message,
  Spin,
} from "antd";
import { EyeOutlined } from "@ant-design/icons";
import moment from "moment";
import {
  fetchOrders,
  updateOrderStatus,
  getOrderById,
} from "../../services/api";

const { Option } = Select;

const OrderManagement = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewOrder, setViewOrder] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [statusFilter, setStatusFilter] = useState("all");
  const [error, setError] = useState(null);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const data = await fetchOrders();
      const sorted = data.sort(
        (a, b) => new Date(b.orderDate) - new Date(a.orderDate)
      );
      setOrders(sorted);
    } catch (err) {
      console.error("Error loading orders:", err);
      setError("Failed to load orders. Please try again.");
      message.error("Failed to load orders.");
    } finally {
      setLoading(false);
    }
  };

  const showOrderDetails = async (id) => {
    try {
      setLoading(true);
      const details = await getOrderById(id);
      setViewOrder(details);
      setIsModalVisible(true);
    } catch (err) {
      message.error("Failed to fetch order details.");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      setLoading(true);
      await updateOrderStatus(id, status);
      setOrders((prev) =>
        prev.map((order) => (order.id === id ? { ...order, status } : order))
      );
      if (viewOrder?.id === id) {
        setViewOrder({ ...viewOrder, status });
      }
      message.success(`Status updated to ${status}`);
    } catch {
      message.error("Failed to update status.");
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "orange";
      case "processing":
        return "blue";
      case "shipped":
        return "purple";
      case "delivered":
        return "green";
      case "cancelled":
        return "red";
      default:
        return "default";
    }
  };

  const filteredOrders =
    statusFilter === "all"
      ? orders
      : orders.filter((o) => o.status === statusFilter);

  const columns = [
    {
      title: "Order ID",
      dataIndex: "id",
      render: (id) => <strong>{id}</strong>,
    },
    {
      title: "Customer",
      render: (_, r) => (
        <>
          <div>{r.customerName}</div>
          <div style={{ color: "#999", fontSize: 12 }}>{r.customerEmail}</div>
        </>
      ),
    },
    {
      title: "Date",
      dataIndex: "orderDate",
      render: (d) => moment(d).format("MMM DD, YYYY h:mm A"),
    },
    {
      title: "Total",
      render: (_, r) => `Nrs.${r.total?.toFixed(2)}`,
    },
    {
      title: "Status",
      dataIndex: "status",
      render: (s) => <Tag color={getStatusColor(s)}>{s.toUpperCase()}</Tag>,
    },
    {
      title: "Actions",
      render: (_, r) => (
        <Space>
          <Button
            icon={<EyeOutlined />}
            type="primary"
            onClick={() => showOrderDetails(r.id)}
          >
            View
          </Button>
          <Select
            defaultValue={r.status}
            onChange={(val) => handleStatusChange(r.id, val)}
            style={{ width: 130 }}
          >
            {["pending", "processing", "shipped", "delivered", "cancelled"].map(
              (status) => (
                <Option key={status} value={status}>
                  {status}
                </Option>
              )
            )}
          </Select>
        </Space>
      ),
    },
  ];

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div className="order-management">
      <div className="filter-section" style={{ marginBottom: 20 }}>
        <Select
          value={statusFilter}
          onChange={(val) => setStatusFilter(val)}
          style={{ width: 200, marginRight: 16 }}
        >
          <Option value="all">All Orders</Option>
          <Option value="pending">Pending</Option>
          <Option value="processing">Processing</Option>
          <Option value="shipped">Shipped</Option>
          <Option value="delivered">Delivered</Option>
          <Option value="cancelled">Cancelled</Option>
        </Select>

        <Button onClick={loadOrders} type="primary">
          Refresh
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={filteredOrders}
        rowKey="id"
        loading={loading}
        pagination={{ pageSize: 10 }}
      />

      <Modal
        title="Order Details"
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={<Button onClick={() => setIsModalVisible(false)}>Close</Button>}
        width={800}
      >
        {viewOrder ? (
          <>
            <Descriptions bordered size="small" column={2}>
              <Descriptions.Item label="Order ID" span={2}>
                {viewOrder.id}
              </Descriptions.Item>
              <Descriptions.Item label="Customer">
                {viewOrder.customerName}
              </Descriptions.Item>
              <Descriptions.Item label="Email">
                {viewOrder.customerEmail}
              </Descriptions.Item>
              <Descriptions.Item label="Date" span={2}>
                {moment(viewOrder.orderDate).format("MMMM DD, YYYY h:mm A")}
              </Descriptions.Item>
              <Descriptions.Item label="Status" span={2}>
                <Tag color={getStatusColor(viewOrder.status)}>
                  {viewOrder.status?.toUpperCase()}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Shipping Address" span={2}>
                {viewOrder.shippingAddress?.address}, {viewOrder.shippingAddress?.city},{" "}
                {viewOrder.shippingAddress?.postalCode} <br />
                Phone: {viewOrder.shippingAddress?.phone}
              </Descriptions.Item>
            </Descriptions>

            <h3 style={{ marginTop: 24 }}>Items</h3>
            <Table
              dataSource={viewOrder.items}
              pagination={false}
              rowKey="productId"
              columns={[
                {
                  title: "Product",
                  render: (_, item) => (
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <img
                        src={item.imgUrl || "/placeholder.svg"}
                        alt={item.productName}
                        width={40}
                        height={40}
                        style={{ objectFit: "cover", borderRadius: 4 }}
                      />
                      <span>{item.productName}</span>
                    </div>
                  ),
                },
                {
                  title: "Price",
                  dataIndex: "price",
                  render: (p) => `Nrs.${p.toFixed(2)}`,
                },
                {
                  title: "Qty",
                  dataIndex: "quantity",
                },
                {
                  title: "Subtotal",
                  render: (item) =>
                    `Nrs.${(item.price * item.quantity).toFixed(2)}`,
                },
              ]}
              summary={() => (
                <Table.Summary fixed>
                  <Table.Summary.Row>
                    <Table.Summary.Cell colSpan={3}>
                      <strong>Total</strong>
                    </Table.Summary.Cell>
                    <Table.Summary.Cell>
                      <strong>Nrs.{viewOrder.total?.toFixed(2)}</strong>
                    </Table.Summary.Cell>
                  </Table.Summary.Row>
                </Table.Summary>
              )}
            />
          </>
        ) : (
          <div className="loading-container">
            <Spin size="large" />
            <p>Loading order...</p>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default OrderManagement;
