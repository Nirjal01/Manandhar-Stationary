import { lazy, Suspense } from "react"
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom"
import "bootstrap/dist/css/bootstrap.min.css"
import NavBar from "./components/Navbar/Navbar"
import Footer from "./components/Footer/Footer"
import Loader from "./components/Loader/Loader"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import ProtectedRoute from "./components/ProtectedRoute"

// Lazy load page components
const Home = lazy(() => import("./pages/Home"))
const Shop = lazy(() => import("./pages/Shop"))
const Cart = lazy(() => import("./pages/Cart"))
const Product = lazy(() => import("./pages/Product"))
const Login = lazy(() => import("./pages/Login/Login"))
const Register = lazy(() => import("./pages/Register/Register"))

// Lazy load admin components
const AdminLayout = lazy(() => import("./pages/Admin/AdminLayout"))
const AdminDashboard = lazy(() => import("./pages/Admin/AdminDashboard"))
const ProductManagement = lazy(() => import("./pages/Admin/ProductManagement"))
const OrderManagement = lazy(() => import("./pages/Admin/OrderManagement"))

function App() {
  return (
    <Suspense fallback={<Loader />}>
      <Router>
        <ToastContainer
          position="top-right"
          autoClose={1000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
        <MainRoutes />
      </Router>
    </Suspense>
  )
}

function MainRoutes() {
  const location = useLocation()
  const adminRoutes = ["/admin", "/admin/*"]
  const hideFooterRoutes = ["/login", "/register", "/admin", "/admin/*"]

  // Check if current path is an admin route
  const isAdminRoute = adminRoutes.some(
    (route) =>
      location.pathname === route || (route.endsWith("/*") && location.pathname.startsWith(route.slice(0, -2))),
  )

  // Check if footer should be hidden
  const shouldHideFooter = hideFooterRoutes.some(
    (route) =>
      location.pathname === route || (route.endsWith("/*") && location.pathname.startsWith(route.slice(0, -2))),
  )

  return (
    <>
      {/* Only show NavBar if not on admin routes */}
      {!isAdminRoute && <NavBar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/shop/:id" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute requireAdmin={true}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<ProductManagement />} />
          <Route path="orders" element={<OrderManagement />} />
        </Route>
      </Routes>

      {!shouldHideFooter && <Footer />}
    </>
  )
}

export default App

