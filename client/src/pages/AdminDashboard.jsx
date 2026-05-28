import {
  Row,
  Col,
  Card,
  Button,
  Table,
  Form,
  Badge,
  Nav
} from "react-bootstrap";

import {
  useState,
  useEffect
} from "react";

import {
  useNavigate
} from "react-router-dom";

import {

  FaBox,
  FaShoppingCart,
  FaRupeeSign,
  FaTrash,
  FaEdit,
  FaUserMd,
  FaHeart,
  FaTachometerAlt,
  FaPlus,
  FaSignOutAlt,
  FaMoon,
  FaSun,
  FaChartBar,
  FaHome

} from "react-icons/fa";

import {

  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,

  getOrders,
  updateOrder,
  deleteOrder,

  getAppointments,
  updateAppointment,
  deleteAppointment,

  getDonations,
  updateDonation,
  deleteDonation

} from "../services/api";

function AdminDashboard() {

  const navigate =
    useNavigate();

  const [activePage, setActivePage] =
    useState("dashboard");

  const [darkMode, setDarkMode] =
    useState(false);

  const [products, setProducts] =
    useState([]);

  const [orders, setOrders] =
    useState([]);

  const [appointments, setAppointments] =
    useState([]);

  const [donations, setDonations] =
    useState([]);

  const [editId, setEditId] =
    useState(null);

  const [replyText, setReplyText] =
    useState("");

  const [form, setForm] =
    useState({

      name: "",
      price: "",
      image: "",
      category: "",
      description: "",
      stock: 1

    });

  const theme = {

    background:
      darkMode
        ? "#0f172a"
        : "#f1f5f9",

    card:
      darkMode
        ? "#1e293b"
        : "#ffffff",

    text:
      darkMode
        ? "#ffffff"
        : "#0f172a",

    sidebar:
      darkMode
        ? "#111827"
        : "#ffffff"

  };

  // LOAD DATA

  const loadData = async () => {

    try {

      const p =
        await getProducts();

      const o =
        await getOrders();

      const a =
        await getAppointments();

      const d =
        await getDonations();

      setProducts(p.data || []);

      setOrders(o.data || []);

      setAppointments(a.data || []);

      setDonations(d.data || []);

    }

    catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    loadData();

  }, []);

  // LOGOUT

  const handleLogout = () => {

    localStorage.clear();

    navigate("/login");

    window.location.reload();

  };

  // PRODUCT

  const handleSubmit =
    async (e) => {

    e.preventDefault();

    const payload = {

      ...form,

      price:
        Number(form.price),

      stock:
        Number(form.stock)

    };

    try {

      if (editId) {

        await updateProduct(
          editId,
          payload
        );

        alert(
          "Product Updated"
        );

      }

      else {

        await addProduct(
          payload
        );

        alert(
          "Product Added"
        );

      }

      setForm({

        name: "",
        price: "",
        image: "",
        category: "",
        description: "",
        stock: 1

      });

      setEditId(null);

      loadData();

    }

    catch (error) {

      console.log(error);

    }

  };

  const handleEdit =
    (product) => {

    setForm(product);

    setEditId(product._id);

    setActivePage(
      "addproduct"
    );

  };

  const handleDeleteProduct =
    async (id) => {

    await deleteProduct(id);

    loadData();

  };

  // ORDER

  const handleDeliver =
    async (id) => {

    await updateOrder(id, {

      status:
        "Delivered"

    });

    loadData();

  };

  const handleDeleteOrder =
    async (id) => {

    await deleteOrder(id);

    loadData();

  };

  // APPOINTMENT

  const handleAcceptAppointment =
    async (id) => {

    await updateAppointment(id, {

      status:
        "Accepted"

    });

    loadData();

  };

  const handleDeleteAppointment =
    async (id) => {

    await deleteAppointment(id);

    loadData();

  };

  // DONATION

  const handleDonationAccept =
    async (id) => {

    await updateDonation(id, {

      status:
        "Accepted"

    });

    loadData();

  };

  const handleReply =
    async (id) => {

    await updateDonation(id, {

      reply:
        replyText,

      status:
        "Thanked"

    });

    alert(
      "Reply Sent"
    );

    setReplyText("");

    loadData();

  };

  const handleDeleteDonation =
    async (id) => {

    await deleteDonation(id);

    loadData();

  };

  // REVENUE

  const revenue =
    orders.reduce(

      (acc, item) =>

        acc +
        (item.totalAmount || 0),

      0

    );

  // REPORT

  const generateReport =
    () => {

    localStorage.setItem(

      "petkartReport",

      JSON.stringify({

        products,
        orders,
        appointments,
        donations,
        revenue

      })

    );

    window.open(
      "/report",
      "_blank"
    );

  };

  // SIDEBAR ITEMS

  const menuItems = [

    {
      key: "dashboard",
      label: "Dashboard",
      icon: <FaTachometerAlt />
    },

    {
      key: "addproduct",
      label: "Add Product",
      icon: <FaPlus />
    },

    {
      key: "products",
      label: "Products",
      icon: <FaBox />
    },

    {
      key: "orders",
      label: "Orders",
      icon: <FaShoppingCart />
    },

    {
      key: "appointments",
      label: "Appointments",
      icon: <FaUserMd />
    },

    {
      key: "donations",
      label: "Donations",
      icon: <FaHeart />
    }

  ];

  return (

    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background:
          theme.background
      }}
    >

      {/* SIDEBAR */}

      <div
        style={{
          width: "270px",
          background:
            theme.sidebar,
          padding: "20px",
          borderRight:
            darkMode
              ? "1px solid #334155"
              : "1px solid #e2e8f0"
        }}
      >

        <h2
          style={{
            color:
              "#ff7a00",
            fontWeight:
              "bold",
            marginBottom:
              "40px",
            textAlign:
              "center"
          }}
        >

          🐾 PetKart

        </h2>

        <Nav className="flex-column">

          {menuItems.map((item) => (

            <Button

              key={item.key}

              onClick={() =>
                setActivePage(
                  item.key
                )
              }

              className="mb-3 text-start"

              style={{

                background:

                  activePage === item.key
                    ? "#ff7a00"
                    : "transparent",

                border: "none",

                color:

                  activePage === item.key
                    ? "#fff"
                    : theme.text,

                padding: "14px",

                borderRadius: "14px",

                fontWeight: "600"

              }}

            >

              <span className="me-2">

                {item.icon}

              </span>

              {item.label}

            </Button>

          ))}

          <Button
            variant="dark"
            className="mt-3"
            onClick={
              generateReport
            }
            style={{
              borderRadius:
                "14px",
              padding:
                "12px"
            }}
          >

            <FaChartBar className="me-2" />

            Generate Report

          </Button>

        </Nav>

      </div>

      {/* MAIN */}

      <div
        style={{
          flex: 1,
          padding: "30px"
        }}
      >

        {/* HEADER */}

        <div className="d-flex justify-content-between align-items-center mb-4">

          <h2
            style={{
              color:
                theme.text,
              fontWeight:
                "700"
            }}
          >

            Admin Dashboard

          </h2>

          <div
            className="d-flex align-items-center"
            style={{
              gap: "12px"
            }}
          >

            <Button
              variant={
                darkMode
                  ? "light"
                  : "dark"
              }
              onClick={() =>
                setDarkMode(
                  !darkMode
                )
              }
              style={{
                borderRadius:
                  "12px",
                padding:
                  "10px 16px",
                border:
                  "none"
              }}
            >

              {
                darkMode
                  ? <FaSun />
                  : <FaMoon />
              }

            </Button>

            <Button

              onClick={() =>
                navigate("/")
              }

              className="d-flex align-items-center"

              style={{

                background:
                  "linear-gradient(135deg,#0f172a,#1e293b)",

                border:
                  "none",

                color:
                  "#fff",

                padding:
                  "10px 22px",

                borderRadius:
                  "14px",

                fontWeight:
                  "600"

              }}
            >

              <FaHome className="me-2" />

              Home

            </Button>

            <Button
              variant="danger"
              onClick={
                handleLogout
              }
              style={{
                borderRadius:
                  "14px",
                padding:
                  "10px 22px",
                fontWeight:
                  "600"
              }}
            >

              <FaSignOutAlt className="me-2" />

              Logout

            </Button>

          </div>

        </div>
        
{/* PRODUCTS */}

{activePage === "products" && (

  <Card
    className="shadow border-0 rounded-4 p-4"
    style={{
      background: theme.card,
      color: theme.text
    }}
  >

    <div className="d-flex justify-content-between align-items-center mb-4">

      <h3 className="fw-bold">
        Products Management
      </h3>

      <Button
        onClick={() =>
          setActivePage("addproduct")
        }
        style={{
          background:
            "linear-gradient(135deg,#ff7a00,#ff9500)",
          border: "none",
          borderRadius: "12px",
          padding: "10px 18px",
          fontWeight: "600"
        }}
      >

        <FaPlus className="me-2" />

        Add Product

      </Button>

    </div>

    <Table
      responsive
      hover
      bordered
      style={{

        overflow: "hidden",

        borderRadius: "16px",

        background:
          darkMode
            ? "#1e293b"
            : "#fff",

        color:
          theme.text

      }}
    >

      <thead>

        <tr
          style={{

            background:
              "linear-gradient(135deg,#ff7a00,#ff9500)",

            color: "#fff"

          }}
        >

          <th className="p-3">
            Image
          </th>

          <th className="p-3">
            Product
          </th>

          <th className="p-3">
            Price
          </th>

          <th className="p-3">
            Category
          </th>

          <th className="p-3">
            Action
          </th>

        </tr>

      </thead>

      <tbody>

        {products.map((p) => (

          <tr
            key={p._id}
            style={{

              background:
                darkMode
                  ? "#1e293b"
                  : "#fff",

              color:
                theme.text

            }}
          >

            <td className="p-3">

              <img
                src={p.image}
                alt={p.name}

                style={{

                  width: "70px",

                  height: "70px",

                  borderRadius: "12px",

                  objectFit: "cover"

                }}
              />

            </td>

            <td className="p-3 fw-bold">

              {p.name}

            </td>

            <td className="p-3">

              ₹{p.price}

            </td>

            <td className="p-3">

              <Badge bg="warning" text="dark">

                {p.category}

              </Badge>

            </td>

            <td className="p-3">

              <div
                className="d-flex"
                style={{
                  gap: "10px"
                }}
              >

                <Button
                  size="sm"
                  style={{

                    background:
                      "#2563eb",

                    border:
                      "none",

                    borderRadius:
                      "10px"

                  }}

                  onClick={() =>
                    handleEdit(p)
                  }
                >

                  <FaEdit />

                </Button>

                <Button
                  size="sm"
                  style={{

                    background:
                      "#dc2626",

                    border:
                      "none",

                    borderRadius:
                      "10px"

                  }}

                  onClick={() =>
                    handleDeleteProduct(
                      p._id
                    )
                  }
                >

                  <FaTrash />

                </Button>

              </div>

            </td>

          </tr>

        ))}

      </tbody>

    </Table>

  </Card>

)}




{activePage === "orders" && (

  <Card
    className="shadow border-0 rounded-4 p-4"
    style={{
      background: theme.card,
      color: theme.text
    }}
  >

    <h3 className="fw-bold mb-4">
      Orders Management
    </h3>

    <Table responsive hover bordered>

      <thead>

        <tr
          style={{
            background:
              "linear-gradient(135deg,#22c55e,#16a34a)",
            color: "#fff"
          }}
        >

          <th className="p-3">
            Address
          </th>

          <th className="p-3">
            Amount
          </th>

          <th className="p-3">
            Status
          </th>

          <th className="p-3">
            Action
          </th>

        </tr>

      </thead>

      <tbody>

        {orders.map((o) => (

          <tr key={o._id}>

            <td className="p-3">
              {o.address}
            </td>

            <td className="p-3">
              ₹{o.totalAmount}
            </td>

            <td className="p-3">

              <Badge bg="warning" text="dark">

                {o.status}

              </Badge>

            </td>

            <td className="p-3">

              <Button
                size="sm"
                className="me-2"
                style={{
                  background: "#16a34a",
                  border: "none"
                }}
                onClick={() =>
                  handleDeliver(o._id)
                }
              >

                Deliver

              </Button>

              <Button
                size="sm"
                style={{
                  background: "#dc2626",
                  border: "none"
                }}
                onClick={() =>
                  handleDeleteOrder(o._id)
                }
              >

                Delete

              </Button>

            </td>

          </tr>

        ))}

      </tbody>

    </Table>

  </Card>

)}




{activePage === "appointments" && (

  <Card
    className="shadow border-0 rounded-4 p-4"
    style={{
      background: theme.card,
      color: theme.text
    }}
  >

    <h3 className="fw-bold mb-4">
      Appointment Management
    </h3>

    <Table responsive hover bordered>

      <thead>

        <tr
          style={{
            background:
              "linear-gradient(135deg,#3b82f6,#2563eb)",
            color: "#fff"
          }}
        >

          <th className="p-3">
            Name
          </th>

          <th className="p-3">
            Pet
          </th>

          <th className="p-3">
            Problem
          </th>

          <th className="p-3">
            Status
          </th>

          <th className="p-3">
            Action
          </th>

        </tr>

      </thead>

      <tbody>

        {appointments.map((a) => (

          <tr key={a._id}>

            <td className="p-3">
              {a.name}
            </td>

            <td className="p-3">
              {a.petType}
            </td>

            <td className="p-3">
              {a.problem}
            </td>

            <td className="p-3">

              <Badge bg="info">

                {a.status}

              </Badge>

            </td>

            <td className="p-3">

              <Button
                size="sm"
                className="me-2"
                style={{
                  background: "#16a34a",
                  border: "none"
                }}
                onClick={() =>
                  handleAcceptAppointment(
                    a._id
                  )
                }
              >

                Accept

              </Button>

              <Button
                size="sm"
                style={{
                  background: "#dc2626",
                  border: "none"
                }}
                onClick={() =>
                  handleDeleteAppointment(
                    a._id
                  )
                }
              >

                Delete

              </Button>

            </td>

          </tr>

        ))}

      </tbody>

    </Table>

  </Card>

)}



{activePage === "donations" && (

  <Card
    className="shadow border-0 rounded-4 p-4"
    style={{
      background: theme.card,
      color: theme.text
    }}
  >

    <h3 className="fw-bold mb-4">
      Donations Management
    </h3>

    <Table responsive hover bordered>

      <thead>

        <tr
          style={{
            background:
              "linear-gradient(135deg,#ec4899,#db2777)",
            color: "#fff"
          }}
        >

          <th className="p-3">
            Name
          </th>

          <th className="p-3">
            Amount
          </th>

          <th className="p-3">
            Status
          </th>

          <th className="p-3">
            Action
          </th>

        </tr>

      </thead>

      <tbody>

        {donations.map((d) => (

          <tr key={d._id}>

            <td className="p-3">
              {d.name}
            </td>

            <td className="p-3">
              ₹{d.amount}
            </td>

            <td className="p-3">

              <Badge bg="success">

                {
                  d.status ||
                  "Pending"
                }

              </Badge>

            </td>

            <td className="p-3">

              <Button
                size="sm"
                className="me-2"
                style={{
                  background: "#16a34a",
                  border: "none"
                }}
                onClick={() =>
                  handleDonationAccept(
                    d._id
                  )
                }
              >

                Accept

              </Button>

              <Button
                size="sm"
                style={{
                  background: "#dc2626",
                  border: "none"
                }}
                onClick={() =>
                  handleDeleteDonation(
                    d._id
                  )
                }
              >

                Delete

              </Button>

            </td>

          </tr>

        ))}

      </tbody>

    </Table>

  </Card>

)}
{/* ================= ADD PRODUCT ================= */}

{activePage === "addproduct" && (

  <Card
    className="shadow border-0 rounded-4 p-4"
    style={{

      background:
        theme.card,

      color:
        theme.text,

      maxWidth:
        "700px",

      margin:
        "auto"

    }}
  >

    <div className="text-center mb-4">

      <h2
        style={{
          fontWeight: "700"
        }}
      >

        {
          editId
            ? "Update Product"
            : "Add New Product"
        }

      </h2>

      <p
        style={{
          opacity: 0.7
        }}
      >

        Manage your PetKart products professionally

      </p>

    </div>

    <Form onSubmit={handleSubmit}>

      {/* PRODUCT NAME */}

      <Form.Group className="mb-4">

        <Form.Label
          className="fw-bold mb-2"
        >

          Product Name

        </Form.Label>

        <Form.Control

          type="text"

          placeholder="Enter Product Name"

          value={form.name}

          onChange={(e) =>
            setForm({

              ...form,

              name:
                e.target.value

            })
          }

          style={{

            padding:
              "14px",

            borderRadius:
              "14px",

            border:
              darkMode
                ? "1px solid #334155"
                : "1px solid #dbeafe",

            background:
              darkMode
                ? "#0f172a"
                : "#fff",

            color:
              theme.text

          }}
        />

      </Form.Group>

      {/* PRICE */}

      <Form.Group className="mb-4">

        <Form.Label
          className="fw-bold mb-2"
        >

          Product Price

        </Form.Label>

        <Form.Control

          type="number"

          placeholder="Enter Product Price"

          value={form.price}

          onChange={(e) =>
            setForm({

              ...form,

              price:
                e.target.value

            })
          }

          style={{

            padding:
              "14px",

            borderRadius:
              "14px",

            border:
              darkMode
                ? "1px solid #334155"
                : "1px solid #dbeafe",

            background:
              darkMode
                ? "#0f172a"
                : "#fff",

            color:
              theme.text

          }}
        />

      </Form.Group>

      {/* IMAGE URL */}

      <Form.Group className="mb-4">

        <Form.Label
          className="fw-bold mb-2"
        >

          Product Image URL

        </Form.Label>

        <Form.Control

          type="text"

          placeholder="Enter Image URL"

          value={form.image}

          onChange={(e) =>
            setForm({

              ...form,

              image:
                e.target.value

            })
          }

          style={{

            padding:
              "14px",

            borderRadius:
              "14px",

            border:
              darkMode
                ? "1px solid #334155"
                : "1px solid #dbeafe",

            background:
              darkMode
                ? "#0f172a"
                : "#fff",

            color:
              theme.text

          }}
        />

      </Form.Group>

      {/* CATEGORY */}

      <Form.Group className="mb-4">

        <Form.Label
          className="fw-bold mb-2"
        >

          Product Category

        </Form.Label>

        <Form.Select

          value={form.category}

          onChange={(e) =>
            setForm({

              ...form,

              category:
                e.target.value

            })
          }

          style={{

            padding:
              "14px",

            borderRadius:
              "14px",

            border:
              darkMode
                ? "1px solid #334155"
                : "1px solid #dbeafe",

            background:
              darkMode
                ? "#0f172a"
                : "#fff",

            color:
              theme.text

          }}
        >

          <option value="">
            Select Category
          </option>

          <option value="dog">
            Dog
          </option>

          <option value="cat">
            Cat
          </option>

          <option value="medicine">
            Medicine
          </option>

          <option value="food">
            Pet Food
          </option>

          <option value="toy">
            Pet Toys
          </option>

        </Form.Select>

      </Form.Group>

      {/* DESCRIPTION */}

      <Form.Group className="mb-4">

        <Form.Label
          className="fw-bold mb-2"
        >

          Product Description

        </Form.Label>

        <Form.Control

          as="textarea"

          rows={4}

          placeholder="Enter Product Description"

          value={form.description}

          onChange={(e) =>
            setForm({

              ...form,

              description:
                e.target.value

            })
          }

          style={{

            padding:
              "14px",

            borderRadius:
              "14px",

            border:
              darkMode
                ? "1px solid #334155"
                : "1px solid #dbeafe",

            background:
              darkMode
                ? "#0f172a"
                : "#fff",

            color:
              theme.text

          }}
        />

      </Form.Group>

      {/* STOCK */}

      <Form.Group className="mb-4">

        <Form.Label
          className="fw-bold mb-2"
        >

          Product Stock

        </Form.Label>

        <Form.Control

          type="number"

          placeholder="Enter Stock"

          value={form.stock}

          onChange={(e) =>
            setForm({

              ...form,

              stock:
                e.target.value

            })
          }

          style={{

            padding:
              "14px",

            borderRadius:
              "14px",

            border:
              darkMode
                ? "1px solid #334155"
                : "1px solid #dbeafe",

            background:
              darkMode
                ? "#0f172a"
                : "#fff",

            color:
              theme.text

          }}
        />

      </Form.Group>

      {/* BUTTONS */}

      <div className="d-flex gap-3">

        <Button

          type="submit"

          style={{

            flex: 1,

            background:
              "linear-gradient(135deg,#ff7a00,#ff9500)",

            border:
              "none",

            padding:
              "14px",

            borderRadius:
              "14px",

            fontWeight:
              "700",

            fontSize:
              "16px"

          }}
        >

          {
            editId
              ? "Update Product"
              : "Add Product"
          }

        </Button>

        <Button

          type="button"

          onClick={() => {

            setForm({

              name: "",
              price: "",
              image: "",
              category: "",
              description: "",
              stock: 1

            });

            setEditId(null);

          }}

          style={{

            background:
              "#dc2626",

            border:
              "none",

            padding:
              "14px 24px",

            borderRadius:
              "14px",

            fontWeight:
              "700"

          }}
        >

          Reset

        </Button>

      </div>

    </Form>

  </Card>

)}

        {/* DASHBOARD */}

        {activePage === "dashboard" && (

          <Row>

            <Col md={3}>
              <Card className="shadow border-0 rounded-4 p-4 text-center">
                <FaBox size={35} className="mx-auto text-primary mb-3" />
                <h5>Total Products</h5>
                <h2>{products.length}</h2>
              </Card>
            </Col>

            <Col md={3}>
              <Card className="shadow border-0 rounded-4 p-4 text-center">
                <FaShoppingCart size={35} className="mx-auto text-success mb-3" />
                <h5>Total Orders</h5>
                <h2>{orders.length}</h2>
              </Card>
            </Col>

            <Col md={3}>
              <Card className="shadow border-0 rounded-4 p-4 text-center">
                <FaUserMd size={35} className="mx-auto text-danger mb-3" />
                <h5>Appointments</h5>
                <h2>{appointments.length}</h2>
              </Card>
            </Col>

            <Col md={3}>
              <Card className="shadow border-0 rounded-4 p-4 text-center">
                <FaRupeeSign size={35} className="mx-auto text-warning mb-3" />
                <h5>Revenue</h5>
                <h2>₹{revenue}</h2>
              </Card>
            </Col>

          </Row>

        )}

      </div>

    </div>

  );

}

export default AdminDashboard;