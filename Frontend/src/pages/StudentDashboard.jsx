import React, { useState } from "react";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "./StudentDashboard.css";
import {
  Container,
  Row,
  Col,
  Card,
  Nav,
  Table,
  Badge,
  ProgressBar,
  Button,
  Modal,
  Alert,
  Form,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import {
  FaUserGraduate,
  FaBook,
  FaChartLine,
  FaBell,
  FaSignOutAlt,
  FaFileDownload,
} from "react-icons/fa";

function StudentDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const navigate = useNavigate();
  const { logout } = useContext(AuthContext);

  const tabs = [
    { key: "overview", label: "Overview" },
    { key: "attendance", label: "Attendance" },
    { key: "analytics", label: "Analytics" },
    { key: "notifications", label: "Notifications" },
    { key: "logout", label: "Logout" },
  ];

  const handleLogoutClick = () => {
    setShowLogoutModal(true);
  };

  const confirmLogout = () => {
    // localStorage.clear();
    logout();
    setShowLogoutModal(false);
    navigate("/", { replace: true });
  };

  return (
    <div className="dashboard-bg">
      <Container fluid>
        <Row className="g-0">
          {/* ================= SIDEBAR ================= */}
          <Col xs={12} md={3} lg={2} className="sidebar p-3">
            <h4 className="text-white text-center mb-4">
              Student Panel
            </h4>

            <Nav className="flex-md-column flex-row justify-content-around text-center">
              {tabs.map((tab) => (
                <Nav.Link
                  key={tab.key}
                  className={`nav-item-custom ${activeTab === tab.key ? "active" : ""
                    }`}
                  onClick={() =>
                    tab.key === "logout"
                      ? handleLogoutClick()
                      : setActiveTab(tab.key)
                  }
                >
                  {tab.label}
                </Nav.Link>
              ))}
            </Nav>
          </Col>

          {/* ================= CONTENT ================= */}
          <Col xs={12} md={9} lg={10} className="content-area p-4">
            {activeTab === "overview" && <Overview />}
            {activeTab === "attendance" && <AttendancePanel />}
            {activeTab === "analytics" && <AnalyticsPanel />}
            {activeTab === "notifications" && <NotificationPanel />}
          </Col>
        </Row>
      </Container>

      {/* ================= LOGOUT MODAL ================= */}
      <Modal
        show={showLogoutModal}
        onHide={() => setShowLogoutModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Confirm Logout</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          Are you sure you want to logout from Student Panel?
        </Modal.Body>

        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => setShowLogoutModal(false)}
          >
            Cancel
          </Button>

          <Button variant="danger" onClick={confirmLogout}>
            Yes, Logout
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

/* ========================= OVERVIEW ========================= */

function Overview() {
  return (
    <>
      <h3 className="text-white mb-4">Student Overview</h3>

      <Row className="g-4">
        <Col xs={12} sm={6} lg={3}>
          <DashboardCard title="Total Subjects" value="6" icon={<FaBook />} />
        </Col>
        <Col xs={12} sm={6} lg={3}>
          <DashboardCard title="Attendance %" value="88%" icon={<FaChartLine />} />
        </Col>
        <Col xs={12} sm={6} lg={3}>
          <DashboardCard title="Present Days" value="22" icon={<FaUserGraduate />} />
        </Col>
        <Col xs={12} sm={6} lg={3}>
          <DashboardCard title="Alerts" value="3" icon={<FaBell />} />
        </Col>
      </Row>

      <Row className="mt-4">
        <Col xs={12}>
          <Card className="dashboard-card">
            <Card.Body>
              <h5 className="text-white">Attendance Progress</h5>

              <p className="text-light mt-3 mb-1">Present</p>
              <ProgressBar variant="success" now={88} />

              <p className="text-light mt-3 mb-1">Absent</p>
              <ProgressBar variant="danger" now={12} />
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
}

/* ================= ATTENDANCE PANEL ================= */

function AttendancePanel() {
  return (
    <>
      <h3 className="text-white mb-3">Attendance Records</h3>

      <Card className="dashboard-card">
        <Card.Body>
          <div className="d-flex justify-content-between mb-3">
            <Form.Select style={{ maxWidth: "200px" }}>
              <option>All Subjects</option>
              <option>Data Structures</option>
              <option>Operating Systems</option>
            </Form.Select>

            <Button variant="info">
              <FaFileDownload className="me-2" />
              Export CSV
            </Button>
          </div>

          <Table responsive className="custom-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Subject</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>01-03-2026</td>
                <td>Data Structures</td>
                <td>
                  <Badge bg="success">Present</Badge>
                </td>
              </tr>
              <tr>
                <td>02-03-2026</td>
                <td>Operating Systems</td>
                <td>
                  <Badge bg="danger">Absent</Badge>
                </td>
              </tr>
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </>
  );
}

/* ================= ANALYTICS ================= */

function AnalyticsPanel() {
  return (
    <>
      <h3 className="text-white mb-3">Performance Analytics</h3>

      <Alert variant="info">
        Weekly attendance trend is improving 📈
      </Alert>

      <Card className="dashboard-card">
        <Card.Body>
          <h5 className="text-white">Subject-wise Attendance</h5>
          <ProgressBar className="mb-3" variant="success" now={92} label="DS 92%" />
          <ProgressBar className="mb-3" variant="warning" now={75} label="OS 75%" />
          <ProgressBar variant="danger" now={65} label="DBMS 65%" />
        </Card.Body>
      </Card>
    </>
  );
}

/* ================= NOTIFICATIONS ================= */

function NotificationPanel() {
  return (
    <>
      <h3 className="text-white mb-3">Notifications</h3>

      <Alert variant="warning">
        Attendance below 75% in DBMS.
      </Alert>

      <Alert variant="success">
        You have achieved 90% attendance in Data Structures.
      </Alert>
    </>
  );
}

/* ================= DASHBOARD CARD ================= */

function DashboardCard({ title, value, icon }) {
  return (
    <Card className="dashboard-card h-100">
      <Card.Body className="d-flex justify-content-between align-items-center">
        <div>
          <h6 className="text-light">{title}</h6>
          <h3 className="text-white">{value}</h3>
        </div>
        <div className="icon-box">{icon}</div>
      </Card.Body>
    </Card>
  );
}

export default StudentDashboard;