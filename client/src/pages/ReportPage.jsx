
import {
  Card,
  Table,
  Button,
  Row,
  Col
} from "react-bootstrap";

import {
  useNavigate
} from "react-router-dom";

import {
  FaFilePdf,
  FaFileExcel,
  FaArrowLeft,
  FaBox,
  FaShoppingCart,
  FaUserMd,
  FaHeart,
  FaRupeeSign
} from "react-icons/fa";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";

function ReportPage() {

  const navigate =
    useNavigate();

  const reportData =
    JSON.parse(

      localStorage.getItem(
        "petkartReport"
      )

    );

  if (!reportData) {

    return (

      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#f4f6f9"
        }}
      >

        <Card
          className="shadow-lg border-0 rounded-4 p-5 text-center"
          style={{
            width: "500px"
          }}
        >

          <h2 className="fw-bold mb-3">

            No Report Data Found

          </h2>

          <Button
            variant="dark"
            onClick={() =>
              navigate("/admin")
            }
          >

            <FaArrowLeft className="me-2" />

            Back Dashboard

          </Button>

        </Card>

      </div>

    );

  }

  const {

    products,
    orders,
    appointments,
    donations,
    revenue

  } = reportData;

  // PDF DOWNLOAD

  const downloadPDF = () => {

    const doc =
      new jsPDF();

    doc.setFontSize(24);

    doc.text(
      "PetKart Analytics Report",
      50,
      20
    );

    doc.setFontSize(14);

    doc.text(
      `Total Products : ${products.length}`,
      20,
      40
    );

    doc.text(
      `Total Orders : ${orders.length}`,
      20,
      50
    );

    doc.text(
      `Total Appointments : ${appointments.length}`,
      20,
      60
    );

    doc.text(
      `Total Donations : ${donations.length}`,
      20,
      70
    );

    doc.text(
      `Revenue : ₹${revenue}`,
      20,
      80
    );

    autoTable(doc, {

      startY: 100,

      head: [[
        "Address",
        "Amount",
        "Status"
      ]],

      body:
        orders.map((o) => [

          o.address,

          `₹${o.totalAmount}`,

          o.status

        ])

    });

    doc.save(
      "PetKart_Report.pdf"
    );

  };

  // EXCEL DOWNLOAD

  const downloadExcel = () => {

    const worksheet =
      XLSX.utils.json_to_sheet(

        orders.map((o) => ({

          Address:
            o.address,

          Amount:
            o.totalAmount,

          Status:
            o.status

        }))

      );

    const workbook =
      XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(

      workbook,
      worksheet,
      "Orders"

    );

    XLSX.writeFile(

      workbook,

      "PetKart_Report.xlsx"

    );

  };

  return (

    <div
      style={{
        background:
          "#eef2f7",

        minHeight:
          "100vh",

        padding:
          "30px"
      }}
    >

      {/* TOP BAR */}

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h1
          className="fw-bold"
          style={{
            color: "#ff7a00"
          }}
        >

          📊 PetKart Analytics

        </h1>

        <div>

          <Button
            variant="dark"
            className="me-3 rounded-pill px-4"
            onClick={() =>
              navigate("/admin")
            }
          >

            <FaArrowLeft className="me-2" />

            Back Dashboard

          </Button>

          <Button
            variant="danger"
            className="me-3 rounded-pill px-4"
            onClick={downloadPDF}
          >

            <FaFilePdf className="me-2" />

            Download PDF

          </Button>

          <Button
            variant="success"
            className="rounded-pill px-4"
            onClick={downloadExcel}
          >

            <FaFileExcel className="me-2" />

            Download Excel

          </Button>

        </div>

      </div>

      {/* ANALYTICS CARDS */}

      <Row className="mb-4">

        <Col md={2}>

          <Card
            className="shadow border-0 rounded-4 p-4 text-center"
          >

            <FaBox
              size={35}
              className="mx-auto text-primary mb-3"
            />

            <h6>
              Products
            </h6>

            <h2>
              {products.length}
            </h2>

          </Card>

        </Col>

        <Col md={2}>

          <Card
            className="shadow border-0 rounded-4 p-4 text-center"
          >

            <FaShoppingCart
              size={35}
              className="mx-auto text-success mb-3"
            />

            <h6>
              Orders
            </h6>

            <h2>
              {orders.length}
            </h2>

          </Card>

        </Col>

        <Col md={2}>

          <Card
            className="shadow border-0 rounded-4 p-4 text-center"
          >

            <FaUserMd
              size={35}
              className="mx-auto text-danger mb-3"
            />

            <h6>
              Appointments
            </h6>

            <h2>
              {appointments.length}
            </h2>

          </Card>

        </Col>

        <Col md={2}>

          <Card
            className="shadow border-0 rounded-4 p-4 text-center"
          >

            <FaHeart
              size={35}
              className="mx-auto text-warning mb-3"
            />

            <h6>
              Donations
            </h6>

            <h2>
              {donations.length}
            </h2>

          </Card>

        </Col>

        <Col md={4}>

          <Card
            className="shadow border-0 rounded-4 p-4 text-center"
          >

            <FaRupeeSign
              size={35}
              className="mx-auto text-success mb-3"
            />

            <h6>
              Total Revenue
            </h6>

            <h1
              className="fw-bold text-success"
            >
              ₹{revenue}
            </h1>

          </Card>

        </Col>

      </Row>

      {/* ORDER TABLE */}

      <Card
        className="shadow border-0 rounded-4 p-4"
      >

        <div className="d-flex justify-content-between align-items-center mb-4">

          <h3 className="fw-bold">

            Orders Analytics

          </h3>

          <span
            className="badge bg-dark p-3"
          >

            Total Orders :
            {" "}
            {orders.length}

          </span>

        </div>

        <Table
          responsive
          hover
          bordered
          className="align-middle"
        >

          <thead
            style={{
              background:
                "#ff7a00",
              color:
                "#fff"
            }}
          >

            <tr>

              <th>#</th>

              <th>Address</th>

              <th>Amount</th>

              <th>Status</th>

            </tr>

          </thead>

          <tbody>

            {orders.map(

              (o, index) => (

                <tr key={o._id}>

                  <td>
                    {index + 1}
                  </td>

                  <td>
                    {o.address}
                  </td>

                  <td>
                    ₹{o.totalAmount}
                  </td>

                  <td>

                    <span
                      className={
                        o.status ===
                        "Delivered"

                          ? "badge bg-success"

                          : "badge bg-warning text-dark"
                      }
                    >

                      {o.status}

                    </span>

                  </td>

                </tr>

              )

            )}

          </tbody>

        </Table>

      </Card>

    </div>

  );

}

export default ReportPage;

