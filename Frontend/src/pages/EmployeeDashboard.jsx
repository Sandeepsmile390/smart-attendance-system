import React, { useState, useEffect } from "react";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "./EmployeeDashboard.css";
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
  FaCalendarCheck,
  FaChartLine,
  FaClock,
  FaExclamationCircle,
  FaUserTie,
} from "react-icons/fa";

function EmployeeDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const navigate = useNavigate();
  const { logout } = useContext(AuthContext);

  const tabs = [
    { key: "overview", label: "Overview" },
    { key: "attendance", label: "My Attendance" },
    { key: "performance", label: "Performance" },
    { key: "complaint", label: "Raise Complaint" },
    { key: "logout", label: "Logout" },
  ];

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
          {/* SIDEBAR */}
          <Col xs={12} md={3} lg={2} className="sidebar p-3">
            <h4 className="text-white text-center mb-4">
              Employee Panel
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
                      ? setShowLogoutModal(true)
                      : setActiveTab(tab.key)
                  }
                >
                  {tab.label}
                </Nav.Link>
              ))}
            </Nav>
          </Col>

          {/* CONTENT */}
          <Col xs={12} md={9} lg={10} className="content-area p-4">
            {activeTab === "overview" && <Overview />}
            {activeTab === "attendance" && <AttendancePanel />}
            {activeTab === "performance" && <PerformancePanel />}
            {activeTab === "complaint" && <ComplaintPanel />}
          </Col>
        </Row>
      </Container>

      {/* LOGOUT MODAL */}
      <Modal
        show={showLogoutModal}
        onHide={() => setShowLogoutModal(false)}
        centered
      className="text-white">
        <Modal.Header closeButton>
          <Modal.Title>Confirm Logout</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to logout?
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

/* ================= OVERVIEW ================= */

function Overview() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Card className="dashboard-card mb-4">
        <Card.Body className="d-flex justify-content-between align-items-center flex-wrap">
          <div>
            <h4 className="text-white mb-1">Welcome Back, Yash</h4>
            <p className="text-light mb-0">
              {time.toLocaleDateString()} | {time.toLocaleTimeString()}
            </p>
          </div>
          {/* <Badge bg="success" className="p-2 fs-6">
            ⭐ Excellent Performer
          </Badge> */}
        </Card.Body>
      </Card>

      <Row className="g-4">
        <Col xs={12} sm={6} lg={3}>
          <DashboardCard
            title="Total Working Days"
            value="22"
            icon={<FaCalendarCheck />}
          />
        </Col>
        <Col xs={12} sm={6} lg={3}>
          <DashboardCard
            title="Present Days"
            value="20"
            icon={<FaUserTie />}
          />
        </Col>
        <Col xs={12} sm={6} lg={3}>
          <DashboardCard
            title="Attendance %"
            value="91%"
            icon={<FaChartLine />}
          />
        </Col>
        <Col xs={12} sm={6} lg={3}>
          <DashboardCard
            title="Late Entries"
            value="2"
            icon={<FaClock />}
          />
        </Col>
      </Row>

      <Row className="mt-4 g-4">
        <Col lg={6}>
          <Card className="dashboard-card h-100">
            <Card.Body>
              <h5 className="text-white mb-3">Monthly Attendance</h5>

              <p className="text-light mb-1">Present</p>
              <ProgressBar now={91} variant="success" className="mb-3" />

              <p className="text-light mb-1">Absent</p>
              <ProgressBar now={9} variant="danger" />
            </Card.Body>
          </Card>
        </Col>

        <Col lg={6}>
          <Card className="dashboard-card h-100">
            <Card.Body>
              <h5 className="text-white mb-3">Upcoming Holidays</h5>
              <ul className="holiday-list">
                <li>
                  <span>15 March 2026</span>
                  <Badge bg="info">Holi</Badge>
                </li>
                <li>
                  <span>29 March 2026</span>
                  <Badge bg="warning">Good Friday</Badge>
                </li>
                <li>
                  <span>14 April 2026</span>
                  <Badge bg="primary">Ambedkar Jayanti</Badge>
                </li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mt-4">
        <Col>
          <Card className="dashboard-card">
            <Card.Body>
              <h5 className="text-white mb-3">Recent Activity</h5>
              <div className="activity-item">✅ Checked in at 09:05 AM</div>
              <div className="activity-item">📄 Complaint submitted</div>
              <div className="activity-item">🏆 Performance updated</div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
}

/* ================= ATTENDANCE ================= */

function AttendancePanel() {
  return (
    <>
      <h3 className="text-white mb-3">My Attendance Logs</h3>
      <Card className="dashboard-card">
        <Card.Body>
          <Table responsive className="custom-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Check In</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>01-03-2026</td>
                <td>09:05 AM</td>
                <td><Badge bg="success">Present</Badge></td>
              </tr>
              <tr>
                <td>02-03-2026</td>
                <td>-</td>
                <td><Badge bg="danger">Absent</Badge></td>
              </tr>
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </>
  );
}

/* ================= PERFORMANCE ================= */

function PerformancePanel() {
  return (
    <>
      <h3 className="text-white mb-4">Performance Overview</h3>

      {/* KPI CARDS */}
      <Row className="g-4 mb-4">
        <Col md={4}>
          <Card className="dashboard-card text-center">
            <Card.Body>
              <h6 className="text-light">Productivity Score</h6>
              <h2 className="text-success">95%</h2>
              <p className="small">Above company average</p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="dashboard-card text-center">
            <Card.Body>
              <h6 className="text-light">Punctuality</h6>
              <h2 className="text-info">88%</h2>
              <p className="small">2 Late Entries</p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="dashboard-card text-center">
            <Card.Body>
              <h6 className="text-light">Task Completion</h6>
              <h2 className="text-warning">92%</h2>
              <p className="small">24/26 Tasks Completed</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* SKILL BREAKDOWN */}
      <Card className="dashboard-card mb-4">
        <Card.Body>
          <h5 className="mb-3">Skill Breakdown</h5>

          <p>Technical Skills</p>
          <ProgressBar now={90} variant="success" className="mb-3" />

          <p>Communication</p>
          <ProgressBar now={85} variant="info" className="mb-3" />

          <p>Team Collaboration</p>
          <ProgressBar now={93} variant="warning" />
        </Card.Body>
      </Card>

      {/* MONTHLY GROWTH */}
      <Card className="dashboard-card mb-4">
        <Card.Body>
          <h5 className="mb-3">Monthly Growth</h5>

          <ProgressBar
            now={80}
            label="January 80%"
            className="mb-2"
          />
          <ProgressBar
            now={85}
            label="February 85%"
            className="mb-2"
          />
          <ProgressBar
            now={92}
            label="March 92%"
          />
        </Card.Body>
      </Card>

      {/* PERFORMANCE SUMMARY */}
      <Card className="dashboard-card">
        <Card.Body>
          <h5 className="mb-3">Performance Summary</h5>
          <p>
            You are consistently performing above expectations.
            Your productivity and collaboration scores are strong.
            Maintain punctuality to achieve 100% excellence.
          </p>

          <Badge bg="success" className="p-2">
            🏆 Top Performer of the Month
          </Badge>
        </Card.Body>
      </Card>
    </>
  );
}

/* ================= RAISE COMPLAINT ================= */

function ComplaintPanel() {
  const [date, setDate] = useState("");
  const [reason, setReason] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [complaints, setComplaints] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newComplaint = { date, reason, status: "Pending" };
    setComplaints([...complaints, newComplaint]);
    setDate("");
    setReason("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <>
      <h3 className="text-white mb-3">Raise Complaint</h3>

      {submitted && (
        <Alert variant="success">
          Complaint submitted successfully!
        </Alert>
      )}

      <Card className="dashboard-card mb-4">
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            <Row className="g-3">
              <Col md={4}>
                <Form.Group>
                  <Form.Label>Select Date</Form.Label>
                  <Form.Control
                    type="date"
                    value={date}
                    required
                    onChange={(e) => setDate(e.target.value)}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Reason</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Explain technical issue..."
                    value={reason}
                    required
                    onChange={(e) => setReason(e.target.value)}
                  />
                </Form.Group>
              </Col>
              <Col md={2} className="d-flex align-items-end">
                <Button type="submit" variant="warning" className="w-100">
                  <FaExclamationCircle className="me-2" />
                  Submit
                </Button>
              </Col>
            </Row>
          </Form>
        </Card.Body>
      </Card>

      <Card className="dashboard-card">
        <Card.Body>
          <h5 className="text-white">Complaint History</h5>
          <Table responsive className="custom-table mt-3">
            <thead>
              <tr>
                <th>Date</th>
                <th>Reason</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {complaints.length === 0 ? (
                <tr>
                  <td colSpan="3" className="text-center">
                    No complaints raised.
                  </td>
                </tr>
              ) : (
                complaints.map((c, index) => (
                  <tr key={index}>
                    <td>{c.date}</td>
                    <td>{c.reason}</td>
                    <td><Badge bg="warning">{c.status}</Badge></td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </>
  );
}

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

export default EmployeeDashboard;