import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ExpertHelp.css";

const ExpertHelp = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("chat");
  const [selectedExpert, setSelectedExpert] = useState(null);
  const [message, setMessage] = useState("");
  const [chatMessages, setChatMessages] = useState([]);
  const [isConnected, setIsConnected] = useState(false);

  // Sample experts data
  const experts = [
    {
      id: 1,
      name: "Dr. Rajesh Singh",
      specialization: "Plant Pathology",
      experience: "15 years",
      rating: 4.9,
      reviews: 127,
      price: "₹299/session",
      availability: "Online Now",
      languages: ["Hindi", "English", "Punjabi"],
      image: "👨‍🌾",
      badge: "Top Expert",
      responseTime: "2-5 mins",
      expertise: ["Tomato Diseases", "Soil Health", "Organic Farming"]
    },
    {
      id: 2,
      name: "Dr. Priya Sharma",
      specialization: "Horticulture",
      experience: "12 years",
      rating: 4.8,
      reviews: 89,
      price: "₹249/session",
      availability: "Online Now",
      languages: ["Hindi", "English"],
      image: "👩‍🌾",
      badge: "Verified",
      responseTime: "5-10 mins",
      expertise: ["Fruit Crops", "Greenhouse", "Irrigation"]
    },
    {
      id: 3,
      name: "Prof. Amit Kumar",
      specialization: "Soil Science",
      experience: "20 years",
      rating: 4.9,
      reviews: 156,
      price: "₹349/session",
      availability: "Busy",
      languages: ["Hindi", "English", "Tamil"],
      image: "👨‍🔬",
      badge: "Senior Expert",
      responseTime: "10-15 mins",
      expertise: ["Soil Testing", "Fertilizers", "Water Management"]
    },
    {
      id: 4,
      name: "Dr. Sunita Patel",
      specialization: "Entomology",
      experience: "10 years",
      rating: 4.7,
      reviews: 67,
      price: "₹199/session",
      availability: "Online Now",
      languages: ["Hindi", "Gujarati"],
      image: "👩‍🔬",
      badge: "Pest Control",
      responseTime: "3-7 mins",
      expertise: ["Pest Management", "Organic Pesticides", "IPM"]
    }
  ];

  const faqs = [
    {
      question: "How do I connect with an expert?",
      answer: "Simply select an expert from the list and click 'Start Chat'. You can also schedule a call for later.",
      category: "General"
    },
    {
      question: "What information should I provide for crop issues?",
      answer: "Share clear photos of the affected plants, describe symptoms, soil type, weather conditions, and any treatments you've tried.",
      category: "Consultation"
    },
    {
      question: "Are the consultations paid?",
      answer: "First 5 minutes are free. Extended consultations require payment starting from ₹199 per session.",
      category: "Pricing"
    },
    {
      question: "Can I get help in regional languages?",
      answer: "Yes! Our experts speak multiple languages including Hindi, English, Punjabi, Tamil, and Gujarati.",
      category: "General"
    },
    {
      question: "How quickly do experts respond?",
      answer: "Most experts respond within 2-10 minutes during their online hours.",
      category: "Response"
    }
  ];

  const quickQuestions = [
    "My tomato leaves are turning yellow. What should I do?",
    "Best fertilizer for wheat crop?",
    "How to control aphids naturally?",
    "Soil testing recommendations?",
    "Water requirements for rice cultivation?"
  ];

  const handleStartChat = (expert) => {
    setSelectedExpert(expert);
    setIsConnected(true);
    setChatMessages([
      {
        id: 1,
        text: `Hello! I'm ${expert.name}, ${expert.specialization} expert. How can I help you with your farming concerns today?`,
        sender: "expert",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  const handleSendMessage = () => {
    if (message.trim() === "") return;

    const newMessage = {
      id: chatMessages.length + 1,
      text: message,
      sender: "user",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages([...chatMessages, newMessage]);
    setMessage("");

    // Simulate expert response
    setTimeout(() => {
      const responses = [
        "I understand your concern. Let me analyze this...",
        "Based on your description, I recommend...",
        "This is a common issue. Here's what you can do...",
        "I need a bit more information to help better..."
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];

      const expertMessage = {
        id: chatMessages.length + 2,
        text: randomResponse,
        sender: "expert",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChatMessages(prev => [...prev, expertMessage]);
    }, 2000);
  };

  const handleQuickQuestion = (question) => {
    setMessage(question);
  };

  const endChat = () => {
    setSelectedExpert(null);
    setIsConnected(false);
    setChatMessages([]);
  };

  return (
    <div className="expert-help-container">
      {/* Sidebar */}
      <aside className="expert-sidebar">
        <div className="sidebar-header">
          <div className="logo-container" onClick={() => navigate("/Home")}>
            <div className="logo-icon">🌾</div>
            <h2 className="sidebar-logo">KisanSathi</h2>
          </div>
        </div>

        <nav className="sidebar-nav">
          <ul className="sidebar-menu">
            <li className="menu-item" onClick={() => navigate("/Profile")}>
              <span className="menu-icon">👤</span>
              <span className="menu-text">Profile</span>
            </li>
            <li className="menu-item" onClick={() => navigate("/Home")}>
              <span className="menu-icon">🏠</span>
              <span className="menu-text">Home</span>
            </li>
            <li className="menu-item" onClick={() => navigate("/Cropdisease")}>
              <span className="menu-icon">🌿</span>
              <span className="menu-text">Crop Disease</span>
            </li>
            <li className="menu-item active" onClick={() => navigate("/Expert")}>
              <span className="menu-icon">💬</span>
              <span className="menu-text">Expert Help</span>
            </li>
            <li className="menu-item" onClick={() => navigate("/Market")}>
              <span className="menu-icon">💰</span>
              <span className="menu-text">Market Prices</span>
            </li>
          </ul>

          <div className="sidebar-divider"></div>

          <ul className="sidebar-menu secondary-menu">
            <li className="menu-item" onClick={() => navigate("/Schedule")}>
              <span className="menu-icon">📅</span>
              <span className="menu-text">My Appointments</span>
            </li>
            <li className="menu-item" onClick={() => navigate("/Help")}>
              <span className="menu-icon">❓</span>
              <span className="menu-text">Help & Support</span>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="expert-main-content">
        {/* Top Navigation */}
        <header className="expert-top-nav">
          <div className="nav-left">
            <h1 className="page-title">Expert Help Center</h1>
            <p className="page-subtitle">Connect with agricultural experts for personalized guidance</p>
          </div>
          <div className="nav-right">
            <div className="support-stats">
              <div className="stat">
                <span className="stat-value">24/7</span>
                <span className="stat-label">Available</span>
              </div>
              <div className="stat">
                <span className="stat-value">50+</span>
                <span className="stat-label">Experts</span>
              </div>
            </div>
            <button className="nav-btn" onClick={() => navigate("/Home")}>
              <span className="btn-icon">🏠</span>
              Back to Home
            </button>
          </div>
        </header>

        <div className="expert-content">
          {/* Connection Tabs */}
          <div className="connection-tabs">
            <div className="tab-header">
              <button
                className={`tab-btn ${activeTab === "chat" ? "active" : ""}`}
                onClick={() => setActiveTab("chat")}
              >
                💬 Live Chat
              </button>
              <button
                className={`tab-btn ${activeTab === "video" ? "active" : ""}`}
                onClick={() => setActiveTab("video")}
              >
                📹 Video Call
              </button>
              <button
                className={`tab-btn ${activeTab === "schedule" ? "active" : ""}`}
                onClick={() => setActiveTab("schedule")}
              >
                📅 Schedule Call
              </button>
              <button
                className={`tab-btn ${activeTab === "faq" ? "active" : ""}`}
                onClick={() => setActiveTab("faq")}
              >
                ❓ FAQ
              </button>
            </div>

            <div className="tab-content">
              {/* Live Chat Tab */}
              {activeTab === "chat" && (
                <div className="chat-tab">
                  {!isConnected ? (
                    <div className="experts-list-section">
                      <div className="section-header">
                        <h2>👨‍🌾 Available Experts</h2>
                        <p>Choose an expert to start your consultation</p>
                      </div>

                      <div className="experts-grid">
                        {experts.map((expert) => (
                          <div key={expert.id} className="expert-card">
                            <div className="expert-header">
                              <div className="expert-avatar">
                                <span className="avatar-icon">{expert.image}</span>
                                <div className={`availability-dot ${expert.availability === "Online Now" ? "online" : "busy"}`}></div>
                              </div>
                              <div className="expert-info">
                                <h3 className="expert-name">{expert.name}</h3>
                                <p className="expert-specialization">{expert.specialization}</p>
                                <div className="expert-badge">{expert.badge}</div>
                              </div>
                              <div className="expert-rating">
                                <span className="rating-star">⭐</span>
                                <span className="rating-value">{expert.rating}</span>
                                <span className="rating-count">({expert.reviews})</span>
                              </div>
                            </div>

                            <div className="expert-details">
                              <div className="detail-item">
                                <span className="detail-label">Experience:</span>
                                <span className="detail-value">{expert.experience}</span>
                              </div>
                              <div className="detail-item">
                                <span className="detail-label">Response Time:</span>
                                <span className="detail-value">{expert.responseTime}</span>
                              </div>
                              <div className="detail-item">
                                <span className="detail-label">Languages:</span>
                                <span className="detail-value">{expert.languages.join(", ")}</span>
                              </div>
                            </div>

                            <div className="expert-expertise">
                              <h4>Areas of Expertise:</h4>
                              <div className="expertise-tags">
                                {expert.expertise.map((area, index) => (
                                  <span key={index} className="expertise-tag">{area}</span>
                                ))}
                              </div>
                            </div>

                            <div className="expert-footer">
                              <div className="expert-price">{expert.price}</div>
                              <button
                                className={`connect-btn ${expert.availability === "Online Now" ? "available" : "busy"}`}
                                onClick={() => handleStartChat(expert)}
                                disabled={expert.availability !== "Online Now"}
                              >
                                {expert.availability === "Online Now" ? "Start Chat" : "Currently Busy"}
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="chat-interface">
                      <div className="chat-header">
                        <div className="chat-expert-info">
                          <div className="expert-avatar">
                            <span className="avatar-icon">{selectedExpert.image}</span>
                            <div className="availability-dot online"></div>
                          </div>
                          <div className="expert-details">
                            <h3>{selectedExpert.name}</h3>
                            <p>{selectedExpert.specialization}</p>
                            <span className="expert-status">Online</span>
                          </div>
                        </div>
                        <div className="chat-actions">
                          <button className="chat-action-btn" title="Voice Call">
                            📞
                          </button>
                          <button className="chat-action-btn" title="Video Call">
                            📹
                          </button>
                          <button className="chat-action-btn" title="End Chat" onClick={endChat}>
                            ❌
                          </button>
                        </div>
                      </div>

                      <div className="chat-messages">
                        {chatMessages.map((msg) => (
                          <div key={msg.id} className={`message ${msg.sender}`}>
                            <div className="message-content">
                              <p>{msg.text}</p>
                              <span className="message-time">{msg.time}</span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="quick-questions">
                        <h4>Quick Questions:</h4>
                        <div className="question-chips">
                          {quickQuestions.map((question, index) => (
                            <button
                              key={index}
                              className="question-chip"
                              onClick={() => handleQuickQuestion(question)}
                            >
                              {question}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="chat-input">
                        <input
                          type="text"
                          placeholder="Type your message here..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        />
                        <button className="send-btn" onClick={handleSendMessage}>
                          📤 Send
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Video Call Tab */}
              {activeTab === "video" && (
                <div className="video-tab">
                  <div className="video-section">
                    <div className="video-header">
                      <h2>📹 Video Consultation</h2>
                      <p>Connect face-to-face with agricultural experts</p>
                    </div>

                    <div className="video-features">
                      <div className="feature-card">
                        <div className="feature-icon">👁️</div>
                        <h3>Live Inspection</h3>
                        <p>Experts can visually inspect your crops in real-time</p>
                      </div>
                      <div className="feature-card">
                        <div className="feature-icon">📷</div>
                        <h3>Screen Sharing</h3>
                        <p>Share crop images and test results during the call</p>
                      </div>
                      <div className="feature-card">
                        <div className="feature-icon">💾</div>
                        <h3>Recording Available</h3>
                        <p>Get recording of the session for future reference</p>
                      </div>
                    </div>

                    <div className="video-experts">
                      <h3>Available for Video Calls</h3>
                      <div className="video-experts-list">
                        {experts.filter(expert => expert.availability === "Online Now").map(expert => (
                          <div key={expert.id} className="video-expert-card">
                            <div className="expert-avatar">{expert.image}</div>
                            <div className="expert-info">
                              <h4>{expert.name}</h4>
                              <p>{expert.specialization}</p>
                              <span className="expert-price">{expert.price}</span>
                            </div>
                            <button className="video-call-btn">
                              Start Video Call
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Schedule Call Tab */}
              {activeTab === "schedule" && (
                <div className="schedule-tab">
                  <div className="schedule-section">
                    <div className="schedule-header">
                      <h2>📅 Schedule Appointment</h2>
                      <p>Book a consultation at your convenient time</p>
                    </div>

                    <div className="schedule-content">
                      <div className="calendar-section">
                        <h3>Select Date & Time</h3>
                        <div className="calendar-placeholder">
                          <div className="calendar-note">
                            <span>📅</span>
                            <p>Calendar integration coming soon. Our team will contact you to confirm the timing.</p>
                          </div>
                        </div>
                      </div>

                      <div className="booking-form">
                        <h3>Appointment Details</h3>
                        <div className="form-group">
                          <label>Select Expert</label>
                          <select className="form-input">
                            <option>Choose an expert...</option>
                            {experts.map(expert => (
                              <option key={expert.id} value={expert.id}>
                                {expert.name} - {expert.specialization}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="form-group">
                          <label>Preferred Date</label>
                          <input type="date" className="form-input" />
                        </div>
                        <div className="form-group">
                          <label>Preferred Time</label>
                          <select className="form-input">
                            <option>9:00 AM - 10:00 AM</option>
                            <option>10:00 AM - 11:00 AM</option>
                            <option>11:00 AM - 12:00 PM</option>
                            <option>2:00 PM - 3:00 PM</option>
                            <option>3:00 PM - 4:00 PM</option>
                            <option>4:00 PM - 5:00 PM</option>
                          </select>
                        </div>
                        <div className="form-group">
                          <label>Consultation Type</label>
                          <select className="form-input">
                            <option>Video Call</option>
                            <option>Voice Call</option>
                            <option>Chat Consultation</option>
                          </select>
                        </div>
                        <div className="form-group">
                          <label>Brief Description</label>
                          <textarea
                            className="form-input"
                            rows="3"
                            placeholder="Describe your farming issue..."
                          ></textarea>
                        </div>
                        <button className="schedule-btn">
                          📅 Schedule Appointment
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* FAQ Tab */}
              {activeTab === "faq" && (
                <div className="faq-tab">
                  <div className="faq-section">
                    <div className="faq-header">
                      <h2>❓ Frequently Asked Questions</h2>
                      <p>Quick answers to common questions</p>
                    </div>

                    <div className="faq-categories">
                      <button className="category-btn active">All Questions</button>
                      <button className="category-btn">Consultation</button>
                      <button className="category-btn">Pricing</button>
                      <button className="category-btn">Technical</button>
                    </div>

                    <div className="faq-list">
                      {faqs.map((faq, index) => (
                        <div key={index} className="faq-item">
                          <div className="faq-question">
                            <h4>{faq.question}</h4>
                            <span className="faq-category">{faq.category}</span>
                          </div>
                          <div className="faq-answer">
                            <p>{faq.answer}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="contact-support">
                      <h3>Still Need Help?</h3>
                      <p>Can't find what you're looking for? Contact our support team directly.</p>
                      <div className="support-options">
                        <button className="support-btn">
                          📞 Call Support: +91-9876543210
                        </button>
                        <button className="support-btn">
                          ✉️ Email: support@kisansathi.com
                        </button>
                        <button className="support-btn">
                          💬 Live Support
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar - Stats & Tips */}
          <div className="expert-sidebar-right">
            <div className="stats-card">
              <h3>📊 Help Statistics</h3>
              <div className="stats-grid">
                <div className="stat-item">
                  <div className="stat-value">98%</div>
                  <div className="stat-label">Satisfaction Rate</div>
                </div>
                <div className="stat-item">
                  <div className="stat-value">2,500+</div>
                  <div className="stat-label">Farmers Helped</div>
                </div>
                <div className="stat-item">
                  <div className="stat-value">15min</div>
                  <div className="stat-label">Avg. Response</div>
                </div>
                <div className="stat-item">
                  <div className="stat-value">50+</div>
                  <div className="stat-label">Active Experts</div>
                </div>
              </div>
            </div>

            <div className="tips-card">
              <h3>💡 Consultation Tips</h3>
              <div className="tips-list">
                <div className="tip-item">
                  <span className="tip-icon">📷</span>
                  <span>Take clear photos of affected plants</span>
                </div>
                <div className="tip-item">
                  <span className="tip-icon">🌧️</span>
                  <span>Note recent weather conditions</span>
                </div>
                <div className="tip-item">
                  <span className="tip-icon">🧪</span>
                  <span>Share soil test results if available</span>
                </div>
                <div className="tip-item">
                  <span className="tip-icon">⏱️</span>
                  <span>Be specific about when symptoms started</span>
                </div>
              </div>
            </div>

            <div className="emergency-card">
              <div className="emergency-header">
                <span className="emergency-icon">🚨</span>
                <h3>Emergency Help</h3>
              </div>
              <p>Critical crop issues needing immediate attention</p>
              <button className="emergency-btn">
                🚨 Request Emergency Help
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpertHelp;