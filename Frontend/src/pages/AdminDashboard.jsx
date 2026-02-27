import React, { useState } from "react";
import { useEffect} from "react";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "./AdminDashboard.css";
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
  Alert,
  Modal,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import {
  FaUsers,
  FaMobileAlt,
  FaCamera,
  FaBell,
  FaExclamationTriangle,
} from "react-icons/fa";

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const navigate = useNavigate();
  const { logout } = useContext(AuthContext);
  
  const exportCSV = (date = "") => {
    const baseUrl = "http://localhost:5000/api/attendance/export";
    const url = date ? `${baseUrl}?date=${date}` : baseUrl;
    window.open(url, "_blank");
  };
  const tabs = [
    { key: "overview", label: "Overview" },
    { key: "demo", label: "Demo" },
    { key: "classroom", label: "Classroom" },
    { key: "alerts", label: "Alerts" },
    { key: "complaints", label: "Complaints" },
    { key: "logout", label: "Logout" },
  ];

  /* ================= LOGOUT ================= */

  const handleLogoutClick = () => {
    setShowLogoutModal(true);
  };

  const confirmLogout = () => {
    // Clear authentication data
    // localStorage.clear();
    logout();
    setShowLogoutModal(false);

    // Redirect to HOME page
    navigate("/", { replace: true });
  };

  return (
    <div className="dashboard-bg">
      <Container fluid>
        <Row className="g-0">
          {/* ================= SIDEBAR ================= */}
          <Col xs={12} md={3} lg={2} className="sidebar p-3">
            <h4 className="text-white text-center mb-4">
              Smart Attendance
            </h4>

            <Nav className="flex-md-column flex-row justify-content-around text-center">
              {tabs.map((tab) => (
                <Nav.Link
                  key={tab.key}
                  className={`nav-item-custom ${
                    activeTab === tab.key ? "active" : ""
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
            {activeTab === "overview" && <Overview exportCSV={exportCSV} />}
            {activeTab === "classroom" && <ClassroomMonitoring />}
            {activeTab === "alerts" && <AlertsCenter />}
            {activeTab === "complaints" && <ComplaintPanel />}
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
          Are you sure you want to logout from Smart Attendance System?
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



function Overview({exportCSV}) {
  const [stats, setStats] = useState(null);

 useEffect(() => {
  fetch("http://localhost:5000/api/attendance/stats")
    .then(res => res.json())
    .then(data => setStats(data));
}, []);

  if (!stats) return <p className="text-white">Loading...</p>;

  return (
    <>
      <h3 className="text-white mb-4">System Overview</h3>
      <div className="mb-4 d-flex gap-3">
  <Button variant="info" onClick={() => exportCSV()}>
    📄 Export All Attendance CSV
  </Button>

  <Button
    variant="success"
    onClick={() =>
      exportCSV(new Date().toISOString().slice(0, 10))
    }
  >
    📅 Export Today CSV
  </Button>
</div>

      {/* TOP CARDS */}
      <Row className="g-4">
        <Col lg={3}>
          <DashboardCard
            title="Total Students"
            value={stats.totalStudents}
            icon={<FaUsers />}
          />
        </Col>

        <Col lg={3}>
          <DashboardCard
            title="Present Today"
            value={stats.present}
            icon={<FaUsers />}
          />
        </Col>

        <Col lg={3}>
          <DashboardCard
            title="Absent Today"
            value={stats.absent}
            icon={<FaUsers />}
          />
        </Col>

        <Col lg={3}>
          <DashboardCard
            title="Late Entries"
            value={stats.late}
            icon={<FaUsers />}
          />
        </Col>
      </Row>

      {/* ATTENDANCE GRAPH */}
      <Row className="g-4 mt-3">
        <Col lg={6}>
          <Card className="dashboard-card">
            <Card.Body>
              <h5>Today's Attendance Breakdown</h5>

              <p>Present ({stats?.present || 0})</p>
              <ProgressBar
                now={(stats?.present / stats?.totalStudents || 0) * 100}
                variant="success"
              />

              <p className="mt-3">Absent ({stats?.absent || 0})</p>
              <ProgressBar
                now={(stats?.absent / stats?.totalStudents || 0) * 100}
                variant="danger"
              />

              <p className="mt-3">Late ({stats?.late || 0})</p>
              <ProgressBar
                now={(stats?.late / stats?.totalStudents || 0) * 100}
                variant="warning"
              />
            </Card.Body>
          </Card>
        </Col>

        <Col lg={6}>
          <Card className="dashboard-card">
            <Card.Body>
              <h5>Weekly Statistics</h5>
              <h3 className="text-success">
                Avg Attendance: {stats.attendancePercent}%
              </h3>
            </Card.Body>
          </Card>
        </Col>
      </Row>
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

/* ================= OTHER PANELS ================= */

function ClassroomMonitoring() {
  return (
    <>
      <h3 className="text-white mb-3">Classroom Monitoring</h3>
      <Card className="dashboard-card">
        <Card.Body>
          <h5 className="text-white">Anti-Spoofing Detection</h5>
          <ProgressBar now={60} label="6 min left" />
        </Card.Body>
      </Card>
    </>
  );
}

function AlertsCenter() {
  return (
    <>
      <h3 className="text-white mb-3">System Alerts</h3>

      <Alert variant="danger">
        <FaBell className="me-2" />
        Face Authentication Failed
      </Alert>

      <Alert variant="warning">
        <FaExclamationTriangle className="me-2" />
        Anti-Spoof Alert Triggered
      </Alert>
    </>
  );
}

function ComplaintPanel() {
  return (
    <>
      <h3 className="text-white mb-3">Complaint Panel</h3>

      <Table responsive className="custom-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Reason</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Rahul</td>
            <td>Marked Absent</td>
            <td>
              <Badge bg="warning">Pending</Badge>
            </td>
            <td>
              <Button size="sm" variant="success" className="me-2">
                Approve
              </Button>
              <Button size="sm" variant="danger">
                Reject
              </Button>
            </td>
          </tr>
        </tbody>
      </Table>
    </>
  );
}

export default AdminDashboard;