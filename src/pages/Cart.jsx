import { useEffect, useState } from "react";
import {
  Col,
  Container,
  Row,
  Button,
  Modal,
  Form,
  Badge,
} from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  addToCart,
  decreaseQty,
  deleteProduct,
  clearCart,
} from "../app/features/cart/cartSlice";
import { createOrder } from "../services/api";
import { isLoggedIn, getCurrentUser } from "../services/auth";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

const Cart = () => {
  const { cartList } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    address: "",
    city: "",
    postalCode: "",
    phone: "",
  });

  const totalPrice = cartList.reduce(
    (price, item) => price + item.qty * item.price,
    0
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleCheckout = () => {
    if (!isLoggedIn()) {
      toast.error("Please login to place an order");
      navigate("/login");
      return;
    }

    if (cartList.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    setShowModal(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();

    if (!isLoggedIn()) {
      toast.error("Please login to place an order");
      navigate("/login");
      return;
    }

    try {
      setIsSubmitting(true);
      const user = getCurrentUser();

      const items = cartList.map((item) => ({
        productId: item.id,
        productName: item.productName,
        price: item.price,
        quantity: item.qty,
        imgUrl: item.imgUrl,
      }));

      const orderData = {
        customerName: user.name || user.email.split("@")[0],
        customerEmail: user.email,
        userId: user.id,
        orderDate: new Date().toISOString(),
        status: "pending",
        items: items,
        total: totalPrice,
        shippingAddress: {
          address: formData.address,
          city: formData.city,
          postalCode: formData.postalCode,
          phone: formData.phone,
        },
      };

      await createOrder(orderData);
      dispatch(clearCart());
      setShowModal(false);
      toast.success("Order placed successfully!");

      setFormData({
        address: "",
        city: "",
        postalCode: "",
        phone: "",
      });
    } catch (error) {
      console.error("Error placing order:", error);
      toast.error("Failed to place order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="cart-items" style={{ background: "#fcf7f2" }}>
      <Container>
        <Row className="justify-content-center">
          <Col md={8}>
            {cartList.length === 0 ? (
              <div className="empty-cart text-center py-5">
                <h2 style={{ color: "#6f4e37" }}>No Items in Your Cart</h2>
                <p className="text-muted">
                  Your favorite items are just a click away!
                </p>
                <Button
                  variant="outline-dark"
                  onClick={() => navigate("/shop")}
                  style={{ borderColor: "#6f4e37", color: "#6f4e37" }}
                >
                  Continue Shopping
                </Button>
              </div>
            ) : (
              cartList.map((item) => {
                const productQty = item.price * item.qty;
                return (
                  <div className="cart-list" key={item.id}>
                    <Row className="align-items-center">
                      <Col sm={4} md={3}>
                        <img
                          src={item.imgUrl || "/placeholder.svg"}
                          alt={item.productName}
                          className="img-fluid rounded"
                        />
                      </Col>
                      <Col sm={8} md={9}>
                        <div className="cart-content">
                          <h5 className="mb-1">{item.productName}</h5>
                          <p className="text-muted mb-1">
                            Nrs. {item.price.toFixed(2)} × {item.qty}
                          </p>
                          <strong style={{ color: "#6f4e37" }}>
                            Nrs. {productQty.toFixed(2)}
                          </strong>

                          <div className="mt-2 d-flex align-items-center gap-2">
                            <Button
                              size="sm"
                              variant="outline-secondary"
                              onClick={() =>
                                dispatch(addToCart({ product: item, num: 1 }))
                              }
                            >
                              +
                            </Button>
                            <Button
                              size="sm"
                              variant="outline-secondary"
                              onClick={() => dispatch(decreaseQty(item))}
                            >
                              −
                            </Button>
                            <Button
                              size="sm"
                              variant="outline-danger"
                              onClick={() => dispatch(deleteProduct(item))}
                            >
                              <i className="fa fa-trash" />
                            </Button>
                          </div>
                        </div>
                      </Col>
                    </Row>
                  </div>
                );
              })
            )}
          </Col>

          <Col md={4}>
            {cartList.length > 0 && (
              <div
                className="cart-total p-4 rounded"
                style={{ background: "#fffaf3", border: "1px solid #eee" }}
              >
                <h4 className="mb-3">Cart Summary</h4>
                <div className="d-flex justify-content-between mb-2">
                  <span>Items:</span>
                  <span>{cartList.length}</span>
                </div>
                <div className="d-flex justify-content-between mb-3">
                  <strong>Total:</strong>
                  <strong style={{ color: "#6f4e37" }}>
                    Nrs. {totalPrice.toFixed(2)}
                  </strong>
                </div>
                <Button
                  variant="dark"
                  className="w-100"
                  onClick={handleCheckout}
                  style={{ backgroundColor: "#6f4e37", borderColor: "#6f4e37" }}
                >
                  Place Order
                </Button>
              </div>
            )}
          </Col>
        </Row>
      </Container>

      <Modal
        show={showModal}
        onHide={() => setShowModal(false)}
        centered
        backdrop="static"
      >
        <Modal.Header closeButton>
          <Modal.Title style={{ color: "#6f4e37" }}>
            Shipping Details
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmitOrder}>
            <Form.Group className="mb-3">
              <Form.Label>Address</Form.Label>
              <Form.Control
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                placeholder="123 Coffee Street"
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>City</Form.Label>
              <Form.Control
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
                placeholder="Kathmandu"
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Postal Code</Form.Label>
              <Form.Control
                name="postalCode"
                value={formData.postalCode}
                onChange={handleChange}
                required
                placeholder="44600"
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Phone</Form.Label>
              <Form.Control
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="9800000000"
              />
            </Form.Group>
            <hr />
            <p>
              <strong>Total:</strong>{" "}
              <span style={{ color: "#6f4e37" }}>
                Nrs. {totalPrice.toFixed(2)}
              </span>
            </p>
            <Button
              variant="dark"
              type="submit"
              className="w-100"
              disabled={isSubmitting}
              style={{ backgroundColor: "#6f4e37", borderColor: "#6f4e37" }}
            >
              {isSubmitting ? "Placing Order..." : "Confirm Order"}
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </section>
  );
};

export default Cart;
