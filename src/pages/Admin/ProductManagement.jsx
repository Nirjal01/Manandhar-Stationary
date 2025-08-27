import { useState, useEffect } from "react"
import {
  Table,
  Button,
  Input,
  Space,
  Modal,
  Form,
  Select,
  InputNumber,
  message,
  Popconfirm,
  Tag,
  Row,
  Col,
  Spin,
} from "antd"
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SearchOutlined,
  ExclamationCircleOutlined,
} from "@ant-design/icons"
import { fetchProducts, addProductApi, updateProductApi, deleteProductApi } from "../../services/api"

const { Option } = Select
const { TextArea } = Input
const { confirm } = Modal

const ProductManagement = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [searchText, setSearchText] = useState("")
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [form] = Form.useForm()
  const [error, setError] = useState(null)

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await fetchProducts()
      setProducts(data)
    } catch (err) {
      console.error("Error loading products:", err)
      setError("Failed to load products. Please try again later.")
      message.error("Failed to load products")
    } finally {
      setLoading(false)
    }
  }

  const showAddModal = () => {
    setEditingProduct(null)
    form.resetFields()
    setIsModalVisible(true)
  }

  const showEditModal = (product) => {
    setEditingProduct(product)
    form.setFieldsValue({
      productName: product.productName,
      category: product.category,
      price: product.price,
      amount: product.amount || 0,
      discount: product.discount || 0,
      imgUrl: product.imgUrl,
      shortDesc: product.shortDesc,
      description: product.description,
    })
    setIsModalVisible(true)
  }

  const handleCancel = () => {
    setIsModalVisible(false)
  }

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      setSubmitting(true)

      if (editingProduct) {
        const updatedProduct = await updateProductApi(editingProduct.id, {
          ...editingProduct,
          ...values,
        })
        setProducts(products.map((p) => (p.id === updatedProduct.id ? updatedProduct : p)))
        message.success("Product updated successfully")
      } else {
        const newProduct = await addProductApi({
          ...values,
          avgRating: 0,
          reviews: [],
        })
        setProducts([...products, newProduct])
        message.success("Product added successfully")
      }

      setIsModalVisible(false)
    } catch (err) {
      console.error("Form submission error:", err)
      message.error("Failed to save product. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (productId) => {
    confirm({
      title: "Are you sure you want to delete this product?",
      icon: <ExclamationCircleOutlined />,
      content: "This action cannot be undone.",
      okText: "Yes",
      okType: "danger",
      cancelText: "No",
      async onOk() {
        try {
          setLoading(true)
          await deleteProductApi(productId)
          setProducts(products.filter((p) => p.id !== productId))
          message.success("Product deleted successfully")
        } catch (err) {
          console.error("Error deleting product:", err)
          message.error("Failed to delete product")
        } finally {
          setLoading(false)
        }
      },
    })
  }

  const handleSearch = (value) => {
    setSearchText(value)
  }

  const filteredProducts = products.filter(
    (product) =>
      product.productName?.toLowerCase().includes(searchText.toLowerCase()) ||
      product.category?.toLowerCase().includes(searchText.toLowerCase()),
  )

  const columns = [
    {
      title: "Image",
      dataIndex: "imgUrl",
      key: "imgUrl",
      responsive: ["lg"],
      render: (imgUrl) => <img src={imgUrl || "/placeholder.svg"} alt="Product" className="product-table-image" />,
    },
    {
      title: "Name",
      dataIndex: "productName",
      key: "productName",
      sorter: (a, b) => a.productName?.localeCompare(b.productName),
    },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
      responsive: ["md"],
      filters: [
        { text: "Writing", value: "Writing" },
        { text: "Paper Products", value: "Paper Products" },
        { text: "Desk Accessories", value: "Desk Accessories" },
        { text: "Organizing Tools", value: "Organizing Tools" },
      ],
      onFilter: (value, record) => record.category === value,
      render: (category) => <Tag color="blue">{category}</Tag>,
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      sorter: (a, b) => a.price - b.price,
      render: (price) => `Nrs.${price?.toFixed(2)}`,
    },
    {
      title: "Quantity",
      dataIndex: "amount",
      key: "amount",
      sorter: (a, b) => a.amount - b.amount,
    },
    {
      title: "Discount",
      dataIndex: "discount",
      key: "discount",
      responsive: ["md"],
      render: (discount) => (discount ? `${discount}%` : "-"),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space size="middle" className="action-buttons">
          <Button type="primary" icon={<EditOutlined />} onClick={() => showEditModal(record)}>
            Edit
          </Button>
          <Popconfirm
            title="Are you sure you want to delete this product?"
            onConfirm={() => handleDelete(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button type="primary" danger icon={<DeleteOutlined />}>
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ]

  if (error) {
    return <div className="error-message">{error}</div>
  }

  return (
    <div className="product-management">
      <div className="product-actions">
        <Input
          placeholder="Search products"
          prefix={<SearchOutlined />}
          onChange={(e) => handleSearch(e.target.value)}
          className="search-input"
        />
        <Button type="primary" icon={<PlusOutlined />} onClick={showAddModal}>
          Add Product
        </Button>
      </div>

      {loading ? (
        <div className="loading-container">
          <Spin size="large" />
          <p>Loading products...</p>
        </div>
      ) : (
        <Table columns={columns} dataSource={filteredProducts} rowKey="id" pagination={{ pageSize: 10 }} scroll={{ x: 'max-content' }} />
      )}

      <Modal
        title={editingProduct ? "Edit Product" : "Add New Product"}
        visible={isModalVisible}
        onCancel={handleCancel}
        onOk={handleSubmit}
        confirmLoading={submitting}
        width={800}
        okText={editingProduct ? "Update" : "Add"}
      >
        <Form form={form} layout="vertical" name="productForm">
          <Form.Item
            name="productName"
            label="Product Name"
            rules={[{ required: true, message: "Please enter product name" }]}
            className="product-form-item"
          >
            <Input placeholder="Enter product name" />
          </Form.Item>

          <Form.Item
            name="category"
            label="Category"
            rules={[{ required: true, message: "Please select a category" }]}
            className="product-form-item"
          >
            <Select placeholder="Select a category">
              <Option value="Writing">Writing</Option>
              <Option value="Organizing Tools">Organizing Tools</Option>
              <Option value="Desk Accessories">Desk Accessories</Option>
              <Option value="Paper Products">Paper Products</Option>
            </Select>
          </Form.Item>

          <Row gutter={16}>
            <Col xs={24} md={8}>
              <Form.Item
                name="price"
                label="Price"
                rules={[{ required: true, message: "Please enter price" }]}
                className="product-form-item"
              >
                <InputNumber
                  min={0}
                  step={0.01}
                  style={{ width: "100%" }}
                  formatter={(value) => `Nrs. ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                  parser={(value) => value.replace(/\$\s?|(,*)/g, "")}
                  placeholder="0.00"
                />
              </Form.Item>
            </Col>
            <Col xs={24} md={8}>
              <Form.Item
                name="amount"
                label="Quantity in Stock"
                rules={[{ required: true, message: "Please enter quantity" }]}
                className="product-form-item"
              >
                {/* **MODIFIED: Add max prop to prevent exceeding stock** */}
                <InputNumber
                  min={0}
                  // Set max value based on the original product's amount when editing
                  max={editingProduct ? editingProduct.amount : Infinity}
                  style={{ width: "100%" }}
                  placeholder="0"
                />
              </Form.Item>
            </Col>
            <Col xs={24} md={8}>
              <Form.Item name="discount" label="Discount (%)" className="product-form-item">
                <InputNumber
                  min={0}
                  max={100}
                  style={{ width: "100%" }}
                  formatter={(value) => `${value}%`}
                  parser={(value) => value.replace("%", "")}
                  placeholder="0%"
                />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item name="imgUrl" label="Image URL" className="product-form-item">
            <Input placeholder="Enter image URL" />
          </Form.Item>

          {form.getFieldValue("imgUrl") && (
            <img
              src={form.getFieldValue("imgUrl") || "/placeholder.svg"}
              alt="Product preview"
              className="product-image-preview"
            />
          )}

          <Form.Item
            name="shortDesc"
            label="Short Description"
            rules={[{ required: true, message: "Please enter a short description" }]}
            className="product-form-item"
          >
            <Input placeholder="Enter short description" />
          </Form.Item>

          <Form.Item
            name="description"
            label="Full Description"
            rules={[{ required: true, message: "Please enter full description" }]}
            className="product-form-item"
          >
            <TextArea rows={4} placeholder="Enter full description" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default ProductManagement