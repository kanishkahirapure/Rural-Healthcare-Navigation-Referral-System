import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AIRecommendation.css";
import {
  MdAutoAwesome, MdPerson, MdLocationOn, MdMedicalServices,
  MdSmartToy, MdWarningAmber, MdLocalHospital, MdCheckCircle,
  MdRefresh, MdPhone, MdArrowBack, MdCalendarMonth
} from "react-icons/md";
import { FaHeartbeat } from "react-icons/fa";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { apiAiRecommend, apiGetFacilities, apiGetDoctors } from "../services/api";

function AIRecommendation() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    age: "",
    location: "",
    symptoms: "",
    service: "",
    isEmergency: false,
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");

  const validate = () => {
    const e = {};
    const age = Number(form.age);
    if (!form.age || !Number.isInteger(age) || age < 1 || age > 120) {
      e.age = "Enter an age between 1 and 120.";
    }
    if (!form.location.trim()) e.location = "Please enter your location.";
    if (!form.symptoms.trim()) e.symptoms = "Please describe your symptoms.";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length > 0) { setErrors(e2); return; }
    setErrors({});
    setApiError("");
    setLoading(true);
    setResult(null);

    try {
      const [recommendation, facilities, doctors] = await Promise.all([
        apiAiRecommend({
          symptoms: form.symptoms.trim(),
          age: Number(form.age),
          location: form.location.trim(),
          service: form.service || undefined,
          isEmergency: form.isEmergency,
        }),
        apiGetFacilities(),
        apiGetDoctors().catch(() => []), // only used to pre-select the doctor when booking
      ]);

      if (!Array.isArray(recommendation?.recommendations) || !Array.isArray(facilities)) {
        throw new Error("The recommendation service returned an invalid response.");
      }

      const facilityById = new Map(facilities.map((facility) => [String(facility.id), facility]));
      const databaseRecommendations = recommendation.recommendations.flatMap((item) => {
        const facility = facilityById.get(String(item.facilityId));
        if (!facility) return [];
        const doctor = (doctors || []).find(
          (d) => String(d.facilityId) === String(facility.id) && d.name === item.doctorName
        );
        return [{ ...item, facility, doctor }];
      });

      setResult({
        ...recommendation,
        recommendations: databaseRecommendations,
        omittedRecommendations: recommendation.recommendations.length - databaseRecommendations.length,
      });
    } catch (error) {
      setApiError(error.message || "Unable to load recommendations. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setForm({ age: "", location: "", symptoms: "", service: "", isEmergency: false });
    setResult(null);
    setErrors({});
    setApiError("");
  };

  return (
    <div className="ai-page">
      <LanguageSwitcher className="page-language-switcher" />

      {/* Header */}
      <button className="ai-back-btn" onClick={() => navigate(-1)}>
        <MdArrowBack size={17} /> Back
      </button>
      <header className="ai-header">
        <div className="ai-header-badge">
          <MdAutoAwesome size={14} />
          <span>AI Healthcare Assistant</span>
        </div>
        <h1>AI Health Recommendation</h1>
        <p>Get personalized healthcare guidance based on your symptoms and requirements.</p>
      </header>

      {/* Main Content */}
      <div className="ai-content">

        {/* Form */}
        <section className="ai-form-card">
          <h2>Tell us about your health concern</h2>
          <p className="form-description">
            Enter basic information to receive a suitable healthcare recommendation.
          </p>

          <form onSubmit={handleSubmit}>

            <div className="ai-form-row">
              <div className="ai-form-group">
                <label>Age</label>
                <div className="ai-input-wrap">
                  <MdPerson size={18} className="ai-input-icon" />
                  <input
                    type="number"
                    placeholder="Enter your age"
                    value={form.age}
                    onChange={e => setForm({ ...form, age: e.target.value })}
                    min="1" max="120" required
                  />
                </div>
                {errors.age && <span className="ai-error">{errors.age}</span>}
              </div>

              <div className="ai-form-group">
                <label>Location</label>
                <div className="ai-input-wrap">
                  <MdLocationOn size={18} className="ai-input-icon" />
                  <input
                    type="text"
                    placeholder="Enter your village / city"
                    value={form.location}
                    onChange={e => setForm({ ...form, location: e.target.value })}
                    maxLength="150" required
                  />
                </div>
                {errors.location && <span className="ai-error">{errors.location}</span>}
              </div>
            </div>

            <div className="ai-form-group">
              <label>Symptoms</label>
              <div className="ai-input-wrap ai-textarea-wrap">
                <MdMedicalServices size={18} className="ai-input-icon ai-textarea-icon" />
                <textarea
                  placeholder="Describe your symptoms (e.g. fever, chest pain, cough...)"
                  rows="4"
                  value={form.symptoms}
                  onChange={e => setForm({ ...form, symptoms: e.target.value })}
                  maxLength="1000" required
                />
              </div>
              {errors.symptoms && <span className="ai-error">{errors.symptoms}</span>}
            </div>

            <div className="ai-form-group">
              <label>Healthcare Service</label>
              <div className="ai-input-wrap">
                <MdMedicalServices size={18} className="ai-input-icon" />
                <select
                  value={form.service}
                  onChange={e => setForm({ ...form, service: e.target.value })}
                >
                  <option value="">Select a service (optional)</option>
                  <option value="General Consultation">General Consultation</option>
                  <option value="Emergency Care">Emergency Care</option>
                  <option value="Diagnostic Services">Diagnostic Services</option>
                  <option value="Specialist Consultation">Specialist Consultation</option>
                  <option value="Maternity Care">Maternity Care</option>
                </select>
              </div>
            </div>

            <label className="ai-emergency-option">
              <input
                type="checkbox"
                checked={form.isEmergency}
                onChange={e => setForm({ ...form, isEmergency: e.target.checked })}
              />
              Mark this request as an emergency
            </label>

            <button type="submit" className="recommend-btn" disabled={loading}>
              {loading ? (
                <>
                  <span className="ai-spinner"></span>
                  Checking hospital records and analyzing your information...
                </>
              ) : (
                <>
                  <MdAutoAwesome size={18} />
                  Get AI Recommendation
                </>
              )}
            </button>

          </form>

          {apiError && <p className="ai-api-error" role="alert">{apiError}</p>}

          {/* Result */}
          {result && (
            <div className="ai-result">
              <div className="ai-result-header">
                <div className="ai-result-icon">
                  <MdCheckCircle size={26} color="#059669" />
                </div>
                <div>
                  <h3>AI Recommendation Ready</h3>
                  <p>Recommended facilities and details are verified against the hospital database.</p>
                </div>
                <span className={`urgency-badge urgency-${(result.urgency || "medium").toLowerCase()}`}>
                  {result.urgency || "MEDIUM"}
                </span>
              </div>

              {result.suggestedSpecialization && (
                <p className="ai-specialization">
                  Suggested specialization: <strong>{result.suggestedSpecialization}</strong>
                </p>
              )}

              {result.omittedRecommendations > 0 && (
                <p className="ai-database-note" role="status">
                  {result.omittedRecommendations} suggestion(s) were omitted because no matching facility record was found.
                </p>
              )}

              {result.recommendations.length === 0 ? (
                <p className="ai-empty-result">
                  No matching facilities were found in the database. Please try different symptoms or contact a healthcare worker.
                </p>
              ) : (
                <div className="ai-recommendation-list">
                  {result.recommendations.map((item) => {
                    const facility = item.facility;
                    return (
                      <article className="ai-database-facility" key={facility.id}>
                        <div className="database-facility-heading">
                          <div className="result-facility-icon">
                            <MdLocalHospital size={22} color="#087ea4" />
                          </div>
                          <div>
                            <small>DATABASE FACILITY</small>
                            <h4>
                              <button
                                type="button"
                                className="ai-facility-link"
                                onClick={() => navigate(`/hospital/${facility.id}`)}
                              >
                                {facility.name}
                              </button>
                            </h4>
                            <p>{facility.type?.replaceAll("_", " ") || "Healthcare facility"} · {facility.operatingStatus || "Status unavailable"}</p>
                          </div>
                          <span className="match-score">{item.matchScore ?? 0}% match</span>
                        </div>

                        {facility.address && (
                          <p className="database-facility-detail">
                            <MdLocationOn size={16} /> {facility.address}
                          </p>
                        )}
                        {facility.contactNumber && (
                          <p className="database-facility-detail">
                            <MdPhone size={15} /> {facility.contactNumber}
                          </p>
                        )}
                        {item.doctorName && (
                          <p className="database-facility-detail">
                            <MdMedicalServices size={15} /> Available doctor: {item.doctorName}
                          </p>
                        )}
                        {item.reason && <p className="database-reason">{item.reason}</p>}

                        <div className="ai-facility-actions">
                          {facility.operatingStatus !== "CLOSED" && (
                            <button
                              type="button"
                              style={{ display: "inline-flex", alignItems: "center", gap: 5, color: "#fff", borderColor: "transparent", background: "linear-gradient(90deg, #087ea4, #0ea5a4)" }}
                              onClick={() => navigate(
                                `/book-appointment?facilityId=${facility.id}${item.doctor ? `&doctorId=${item.doctor.id}` : ""}`
                              )}
                            >
                              <MdCalendarMonth size={14} /> Book appointment
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => navigate(`/hospital/${facility.id}`)}
                          >
                            View hospital information
                          </button>
                          <button
                            type="button"
                            onClick={() => navigate(`/map/${facility.id}`)}
                          >
                            Track location & get directions
                          </button>
                        </div>

                        {Array.isArray(facility.services) && facility.services.length > 0 && (
                          <div className="ai-result-services">
                            <small>SERVICES AVAILABLE AT THIS FACILITY</small>
                            <div className="service-tags">
                              {facility.services.map((service) => (
                                <span key={service}>{service}</span>
                              ))}
                            </div>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}

              {result.disclaimer && <p className="ai-disclaimer">{result.disclaimer}</p>}

              <button className="reset-btn" onClick={handleReset}>
                <MdRefresh size={16} /> New Recommendation
              </button>
            </div>
          )}
        </section>

        {/* Info Card */}
        <section className="ai-info-card">
          <div className="ai-robot-icon">
            <MdSmartToy size={32} color="#7c3aed" />
          </div>

          <h2>How AI Assistance Works</h2>

          <div className="ai-step">
            <div className="ai-step-num">1</div>
            <div>
              <h3>Enter your symptoms</h3>
              <p>Provide your age, location and describe your health concern.</p>
            </div>
          </div>

          <div className="ai-step">
            <div className="ai-step-num">2</div>
            <div>
              <h3>AI analyzes your information</h3>
              <p>The system processes your symptoms to identify suitable options.</p>
            </div>
          </div>

          <div className="ai-step">
            <div className="ai-step-num">3</div>
            <div>
              <h3>Get healthcare guidance</h3>
              <p>Receive database-listed facilities and their recorded services for your condition.</p>
            </div>
          </div>

          <div className="ai-warning">
            <MdWarningAmber size={18} color="#b45309" style={{ flexShrink: 0, marginTop: 2 }} />
            <p>This AI recommendation is for guidance only and is not a substitute for professional medical advice.</p>
          </div>

          <div className="ai-platform-badge">
            <FaHeartbeat size={14} color="#087ea4" />
            <span>Powered by RuralCare AI</span>
          </div>
        </section>

      </div>

    </div>
  );
}

export default AIRecommendation;