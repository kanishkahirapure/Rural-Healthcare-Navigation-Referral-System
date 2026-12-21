import "./App.css";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Dashboard from "./Pages/Dashboard";
import Facilities from "./Pages/Facilities";
import HospitalSearch from "./Pages/HospitalSearch";
import HospitalDetails from "./Pages/HospitalDetails";
import DoctorSearch from "./Pages/DoctorSearch";
import AIRecommendation from "./Pages/AIRecommendation";
import Recommendations from "./Pages/Recommendations";
import Referral from "./Pages/Referral";
import Appointment from "./Pages/Appointment";
import Profile from "./Pages/Profile";
import Contact from "./Pages/Contact";
import EmergencyPage from "./Pages/EmergencyPage";
import Notifications from "./Pages/Notifications";
import AdminDashboard from "./Pages/AdminDashboard";
import FacilityManagement from "./Pages/FacilityManagement";
import DoctorManagement from "./Pages/DoctorManagement";
import ReferralMonitoring from "./Pages/ReferralMonitoring";
import MapNavigation from "./Pages/MapNavigation";
import hospitalImg from "./assets/hospital-home.webp";
import aiDoctorImg from "./assets/ai-doctor-home.webp";
import humanDoctorImg from "./assets/human-doctor-home.webp";
import { useLanguage } from "./context/useLanguage";
import LanguageSwitcher from "./components/LanguageSwitcher";
import { FaHeartbeat, FaRobot, FaHospital, FaCheckCircle } from "react-icons/fa";
import {
  MdEmail, MdPhone, MdLocationOn, MdLocalHospital,
  MdAutoAwesome, MdCalendarMonth, MdMedicalServices,
  MdLink, MdSchool, MdBadge, MdSecurity,
  MdAssignment,
  MdArrowForward
} from "react-icons/md";

function Home() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [serviceSearch, setServiceSearch] = useState("");
  const [locationSearch, setLocationSearch] = useState("");

  const handleFacilitySearch = (event) => {
    event.preventDefault();
    navigate("/facilities", {
      state: {
        requirement: serviceSearch.trim(),
        location: locationSearch.trim(),
      },
    });
  };

  return (
    <div className="app">

      {/* Navbar */}
      <header className="navbar">
        <div className="logo">
          <div className="logo-icon">✚</div>
          <div>
            <h2>RuralCare</h2>
            <span>{t("Healthcare Navigation")}</span>
          </div>
        </div>

        <nav>
          <a href="#home">{t("Home")}</a>
          <a href="#services">{t("Services")}</a>
          <a href="#how-it-works">{t("How It Works")}</a>
          <a href="#about">{t("About")}</a>
          <Link to="/contact">{t("Contact")}</Link>
        </nav>

        <div className="nav-buttons">
          <LanguageSwitcher />
          <Link to="/login" className="login-btn">
          {t("Login")}
          </Link>
          <button className="register-btn" onClick={() => navigate("/register")}>{t("Get Started")}</button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">

          <div className="badge">
            <FaHeartbeat size={13} color="#087e87" />
            {t("AI-Assisted Healthcare Navigation")}
          </div>

          <h1>
            {t("Right Healthcare.")}
            <br />
            <span>{t("Closer to You.")}</span>
          </h1>

          <p>
            {t("Find suitable healthcare facilities, discover available services, and manage referrals through one simple digital platform.")}
          </p>

          <div className="hero-buttons">
            <button className="primary-btn" onClick={() => navigate("/facilities")}>
              {t("Find Healthcare Facility")} <MdArrowForward size={17} />
            </button>
            <button className="secondary-btn" onClick={() => navigate("/ai-recommendation")}>
              <MdAutoAwesome size={16} color="#087ea4" /> {t("AI Recommendation")}
            </button>
          </div>

          <div className="trust-info">
            <div className="trust-item">
              <strong>{t("One")}</strong>
              <span>{t("All key services")}</span>
            </div>
            <div className="divider"></div>
            <div className="trust-item">
              <strong>AI</strong>
              <span>{t("Assisted Recommendations")}</span>
            </div>
            <div className="divider"></div>
            <div className="trust-item">
              <strong>Digital</strong>
              <span>{t("Referral Tracking")}</span>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div className="hero-visual">
          <div className="hero-img-wrap">
            <img src={hospitalImg} alt="Illustration of a healthcare facility" className="hero-img" />

            {/* Floating cards over image */}
            <div className="floating-ai">
              <div className="float-icon-wrap teal-bg">
                <FaRobot size={18} color="#087ea4" />
              </div>
              <div>
                <strong>AI Assistance</strong>
                <p>{t("Explore suitable facilities")}</p>
              </div>
            </div>

            <div className="floating-referral">
              <div className="float-icon-wrap green-bg">
                <FaCheckCircle size={18} color="#059669" />
              </div>
              <div>
                <strong>{t("Digital Referrals")}</strong>
                <p>{t("Follow referral progress")}</p>
              </div>
            </div>

            <div className="floating-stats">
              <div className="float-icon-wrap blue-bg">
                <FaHospital size={18} color="#7c3aed" />
              </div>
              <div>
                <strong>{t("Facility Directory")}</strong>
                <p>{t("Hospitals, clinics and more")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="search-section">
        <div>
          <span className="section-label">{t("QUICK SEARCH")}</span>
          <h2>{t("What healthcare service do you need?")}</h2>
          <p>
            {t("Search for healthcare facilities and services based on your requirements.")}
          </p>
        </div>

        <form className="quick-search" onSubmit={handleFacilitySearch}>
          <div className="input-group">
            <span>🔍</span>
            <input
              aria-label={t("Service, specialist or facility...")}
              placeholder={t("Service, specialist or facility...")}
              value={serviceSearch}
              onChange={(event) => setServiceSearch(event.target.value)}
            />
          </div>

          <div className="input-group location-input">
            <span>📍</span>
            <input
              aria-label={t("Enter location")}
              placeholder={t("Enter location")}
              value={locationSearch}
              onChange={(event) => setLocationSearch(event.target.value)}
            />
          </div>

          <button type="submit" className="search-btn">{t("Search")}</button>
        </form>
      </section>

      {/* Services */}
      <section className="services-section" id="services">
        <div className="home-section-heading">
          <span className="section-label">{t("OUR SERVICES")}</span>
          <h2>{t("Explore healthcare services")}</h2>
          <p>{t("Find facilities, get care recommendations and coordinate next steps in one place.")}</p>
        </div>

          <div className="service-grid">

          <div className="service-card">
            <div className="service-icon blue"><MdLocalHospital size={24} color="#087ea4" /></div>
            <h3>{t("Find Healthcare Facilities")}</h3>
            <p>{t("Search facilities based on location, healthcare services and availability.")}</p>
            <Link to="/facilities">{t("Explore Facilities")} →</Link>
          </div>

          <div className="service-card featured">
            <div className="service-icon teal"><MdAutoAwesome size={24} color="#079b91" /></div>
            <h3>{t("AI Recommendation")}</h3>
            <p>Get AI-assisted facility recommendations based on healthcare requirements and configured facility information.</p>
            <Link to="/ai-recommendation">Get Recommendation →</Link>
          </div>

          <div className="service-card">
            <div className="service-icon purple"><MdAssignment size={24} color="#7c3aed" /></div>
            <h3>{t("Digital Referral")}</h3>
            <p>{t("Create digital referrals and track the referral status between healthcare facilities.")}</p>
            <Link to="/referrals">{t("Manage Referral")} →</Link>
          </div>

          <div className="service-card">
            <div className="service-icon orange"><MdCalendarMonth size={24} color="#d97706" /></div>
            <h3>{t("Appointment Management")}</h3>
            <p>{t("Manage healthcare appointments and keep important information organized.")}</p>
            <Link to="/appointments">{t("Book Appointment")} →</Link>
          </div>

          <div className="service-card">
            <div className="service-icon blue"><MdMedicalServices size={24} color="#087ea4" /></div>
            <h3>{t("Find Doctors")}</h3>
            <p>{t("Explore doctors by specialty and see the facilities where care is available.")}</p>
            <Link to="/doctor-search">{t("Explore Doctors →")}</Link>
          </div>

          <div className="service-card">
            <div className="service-icon teal"><MdLocationOn size={24} color="#079b91" /></div>
            <h3>{t("Maps & Directions")}</h3>
            <p>{t("View facility locations and find directions to plan your visit.")}</p>
            <Link to="/map">{t("Open Map →")}</Link>
          </div>

          <div className="service-card">
            <div className="service-icon orange"><FaHeartbeat size={24} color="#d97706" /></div>
            <h3>{t("Emergency Information")}</h3>
            <p>{t("Quickly access the emergency information available on the platform.")}</p>
            <Link to="/emergency">{t("View Emergency Info →")}</Link>
          </div>

        </div>
      </section>

      {/* AI Section */}
      <section className="ai-section">
        <div className="home-ai-content">
          <div className="ai-badge"><MdAutoAwesome size={13} /> AI-ASSISTED HEALTHCARE</div>

          <h2>
            Smarter navigation for
            <span> better healthcare access.</span>
          </h2>

          <p>
            Enter your healthcare requirement and receive assistance in
            identifying potentially suitable healthcare facilities based on
            available services and configured referral criteria.
          </p>

          <button className="white-btn" onClick={() => navigate("/ai-recommendation")}>
            Try AI Recommendation →
          </button>
        </div>

        <div className="ai-panel">
          <img src={aiDoctorImg} alt="AI healthcare assistant supporting a patient" className="ai-recommendation-art" />
          <div className="ai-panel-header">
            <div className="ai-panel-icon-wrap">
              <MdAutoAwesome size={18} color="#087ea4" />
            </div>
            <div>
              <strong>AI Healthcare Assistant</strong>
              <small>{t("Example recommendation preview")}</small>
            </div>
            <span className="status">●</span>
          </div>

          <div className="chat-message user-message">
            I need a cardiology service.
          </div>

          <div className="chat-message ai-message">
            <span>✨</span>
            Based on the available healthcare information, suitable facilities
            can be identified for further consideration.
          </div>

          <div className="recommendation">
            <small>RECOMMENDED FACILITY TYPE</small>
            <strong>Cardiology Healthcare Facility</strong>
            <span>Based on service availability</span>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="workflow-section" id="how-it-works">
        <div className="home-section-heading">
          <span className="section-label">{t("HOW IT WORKS")}</span>
          <h2>{t("Your care journey, step by step")}</h2>
          <p>{t("From finding care to following a referral, RuralCare helps make each step clearer.")}</p>
        </div>

        <div className="steps">

          <div className="step">
            <div className="step-number">01</div>
            <h3>{t("Enter Requirement")}</h3>
            <p>
              Provide your healthcare service or facility requirement.
            </p>
          </div>

          <div className="step-line"></div>

          <div className="step">
            <div className="step-number">02</div>
            <h3>{t("Find Suitable Facility")}</h3>
            <p>
              Search available facilities and receive AI-assisted
              recommendations.
            </p>
          </div>

          <div className="step-line"></div>

          <div className="step">
            <div className="step-number">03</div>
            <h3>{t("Create Referral")}</h3>
            <p>
              Authorized healthcare workers can create and manage digital
              referrals.
            </p>
          </div>

          <div className="step-line"></div>

          <div className="step">
            <div className="step-number">04</div>
            <h3>{t("Track Status")}</h3>
            <p>
              Monitor referral progress from creation to completion.
            </p>
          </div>

        </div>
      </section>

      <section className="audience-section">
        <div className="home-section-heading">
          <span className="section-label">{t("FOR EVERY CARE ROLE")}</span>
          <h2>{t("Tools for everyone involved in care")}</h2>
          <p>{t("Patients, health workers and facility teams can find the tools they need for their part in the care journey.")}</p>
        </div>
        <div className="audience-grid">
          <article className="audience-card">
            <div className="service-icon blue"><FaHeartbeat size={23} color="#087ea4" /></div>
            <h3>{t("For patients & families")}</h3>
            <p>{t("Explore nearby facilities and doctors, get care recommendations, and keep appointments and referrals organized.")}</p>
            <Link to="/register">{t("Create an account →")}</Link>
          </article>
          <article className="audience-card">
            <div className="service-icon teal"><MdAssignment size={23} color="#079b91" /></div>
            <h3>{t("For health workers")}</h3>
            <p>{t("Find services for patients, coordinate referrals digitally, and follow their progress from your dashboard.")}</p>
            <Link to="/login">{t("Health worker sign in →")}</Link>
          </article>
          <article className="audience-card">
            <div className="service-icon purple"><MdLocalHospital size={23} color="#7c3aed" /></div>
            <h3>{t("For facility teams")}</h3>
            <p>{t("Manage facility and doctor information and support a more connected referral journey across care settings.")}</p>
            <Link to="/login">{t("Team sign in →")}</Link>
          </article>
        </div>
      </section>

      {/* About */}
      <section className="about-section" id="about">
        <img
          src={humanDoctorImg}
          alt="Doctor illustration representing RuralCare's healthcare community"
          className="about-doctor-art"
        />
        <div className="about-body">
          <span className="section-label">{t("ABOUT RURALCARE")}</span>

          <h2>
            {t("Connecting people with")}
            <span> {t("appropriate healthcare information.")}</span>
          </h2>

          <p>
            RuralCare is designed to support rural patients, healthcare
            workers, healthcare facilities and administrators through a
            centralized digital platform for healthcare navigation and
            referral management.
          </p>

          <div className="about-stats">
            <div className="about-stat">
              <strong>{t("One")}</strong>
              <span>Platform Access</span>
            </div>
            <div className="about-stat-divider"></div>
            <div className="about-stat">
              <strong>AI</strong>
              <span>Powered Recommendations</span>
            </div>
            <div className="about-stat-divider"></div>
            <div className="about-stat">
              <strong>Digital</strong>
              <span>Referral System</span>
            </div>
            <div className="about-stat-divider"></div>
            <div className="about-stat">
              <strong>Rural</strong>
              <span>Healthcare Focus</span>
            </div>
          </div>

          <div className="about-actions">
            <button className="about-primary-btn" onClick={() => navigate("/register")}>
              {t("Get Started →")}
            </button>
            <button className="about-secondary-btn" onClick={() => navigate("/facilities")}>
              {t("Explore Facilities")}
            </button>
          </div>
        </div>
      </section>

      <section className="disclaimer">
        <MdMedicalServices size={16} color="#765f2e" />
        <p>
          AI recommendations are intended as assistance based on available
          system information and do not replace professional medical diagnosis
          or clinical judgment.
        </p>
      </section>

      {/* Footer */}
      <footer id="contact" className="site-footer">

        {/* Main Footer */}
        <div className="footer-inner">

          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="footer-logo-icon">
                <FaHeartbeat size={20} color="white" />
              </div>
              <div>
                <h2>RuralCare</h2>
                <span>Healthcare Navigation</span>
              </div>
            </div>
            <p>
              AI-assisted rural healthcare navigation and digital referral
              management platform built to serve rural communities.
            </p>
            <div className="footer-contact-items">
              <div className="footer-contact-item">
                <MdEmail size={15} color="#79b8c9" />
                <span>support@ruralcare.in</span>
              </div>
              <div className="footer-contact-item">
                <MdPhone size={15} color="#79b8c9" />
                <span>+91 98765 43210</span>
              </div>
              <div className="footer-contact-item">
                <MdLocationOn size={15} color="#79b8c9" />
                <span>India — Rural Healthcare Initiative</span>
              </div>
            </div>
          </div>

          {/* Platform Links */}
          <div className="footer-col">
            <h4>
              <MdLocalHospital size={15} color="#79b8c9" /> Platform
            </h4>
            <Link to="/facilities">Healthcare Facilities</Link>
            <Link to="/ai-recommendation">AI Recommendation</Link>
            <Link to="/referrals">Digital Referral</Link>
            <Link to="/appointments">Appointments</Link>
            <Link to="/dashboard">Dashboard</Link>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4>
              <MdLink size={15} color="#79b8c9" /> Quick Links
            </h4>
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#about">About</a>
            <Link to="/contact">Contact Us</Link>
          </div>

          {/* Project Info */}
          <div className="footer-col">
            <h4>
              <MdSchool size={15} color="#79b8c9" /> Project Info
            </h4>
            <div className="footer-info-item">
              <MdBadge size={14} color="#79b8c9" />
              <span>MCA Final Year Project</span>
            </div>
            <div className="footer-info-item">
              <MdCalendarMonth size={14} color="#79b8c9" />
              <span>Session 2026–27</span>
            </div>
            <div className="footer-info-item">
              <MdMedicalServices size={14} color="#79b8c9" />
              <span>Healthcare Technology</span>
            </div>
            <div className="footer-info-item">
              <MdAutoAwesome size={14} color="#79b8c9" />
              <span>AI-Based Navigation System</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="footer-bottom-left">
            <span>© 2026 RuralCare. All rights reserved.</span>
            <span className="footer-dot">•</span>
            <span>AI-Based Rural Healthcare Navigation &amp; Referral System</span>
          </div>
          <div className="footer-bottom-right">
            <MdSecurity size={14} color="#79b8c9" />
            <span>Secure &amp; Privacy Protected</span>
          </div>
        </div>

      </footer>

    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/"                  element={<Home />} />
      <Route path="/login"             element={<Login />} />
      <Route path="/register"          element={<Register />} />

      {/* Patient */}
      <Route path="/dashboard"         element={<Dashboard />} />
      <Route path="/facilities"        element={<Facilities />} />
      <Route path="/hospital-search"   element={<HospitalSearch />} />
      <Route path="/hospital/:id"      element={<HospitalDetails />} />
      <Route path="/doctor-search"     element={<DoctorSearch />} />
      <Route path="/ai-recommendation" element={<AIRecommendation />} />
      <Route path="/recommendations"   element={<Recommendations />} />
      <Route path="/referrals"         element={<Referral />} />
      <Route path="/referral/:id"      element={<Referral />} />
      <Route path="/appointments"      element={<Appointment />} />
      <Route path="/appointment/:id"   element={<Appointment />} />
      <Route path="/book-appointment"  element={<Appointment />} />
      <Route path="/emergency"         element={<EmergencyPage />} />
      <Route path="/notifications"     element={<Notifications />} />
      <Route path="/profile"           element={<Profile />} />
      <Route path="/contact"           element={<Contact />} />
      <Route path="/map"                element={<MapNavigation />} />
      <Route path="/map/:facilityId"    element={<MapNavigation />} />

      {/* Health Worker */}
      <Route path="/worker-dashboard"  element={<Dashboard />} />

      {/* Admin */}
      <Route path="/admin"             element={<AdminDashboard />} />
      <Route path="/admin/facilities"  element={<FacilityManagement />} />
      <Route path="/admin/doctors"     element={<DoctorManagement />} />
      <Route path="/admin/referrals"   element={<ReferralMonitoring />} />
      <Route path="/admin/users"       element={<AdminDashboard />} />
    </Routes>
  );
}

export default App;