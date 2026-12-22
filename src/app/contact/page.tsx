"use client";
import Navbar from "@/common/Navbar";
import Footer from "@/components/Footer";
import { GoodsCta, PageCover, callLink } from "@/components/goods";
import type React from "react";

import { useState } from "react";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa";
import {
  ArrowUpRight,
  Asterisk,
  Briefcase,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Target,
  Zap,
} from "lucide-react";
import "./contact.css";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const contactMethods = [
    {
      icon: <Mail />,
      title: "Email Us",
      description: "Drop us a line anytime",
      contact: "support@growthzee.com",
    },
    {
      icon: <Phone />,
      title: "Call Us",
      description: "Speak with our team",
      contact: "+91 99638 32825",
    },
    {
      icon: <MessageCircle />,
      title: "Live Chat",
      description: "Chat with us online",
      contact: "Available 24/7",
    },
    {
      icon: <MapPin />,
      title: "Visit Us",
      description: "Come say hello",
      contact: "Raipur, Chhattisgarh",
    },
  ];

  const socials = [
    { icon: <FaFacebook />, name: "Facebook" },
    { icon: <FaTwitter />, name: "Twitter" },
    { icon: <FaLinkedin />, name: "LinkedIn" },
    { icon: <FaInstagram />, name: "Instagram" },
  ];

  return (
    <div className="goods-page">
      <Navbar />

      <PageCover
        kicker="Contact"
        breadcrumb="GrowthZee / Contact"
        clip={7} variant="circle"
        title={
          <>
            Let&apos;s Create Something <em>Amazing Together</em>
          </>
        }
        description="Ready to transform your ideas into reality? We're here to help you build something extraordinary."
        primary={{ label: "Message us on WhatsApp", href: callLink }}
        secondary={{ label: "Send a message", href: "#contact-form" }}
      />

      {/* Contact methods */}
      <section className="gp-section">
        <div className="gp-inner">
          <div className="gp-head">
            <div>
              <div className="gp-eyebrow goods-reveal"><Asterisk /> Get in touch</div>
              <h2 className="gp-h2 goods-reveal">
                Pick your <em>channel.</em>
              </h2>
            </div>
          </div>
          <div className="gp-grid gp-grid-4">
            {contactMethods.map((method, index) => (
              <div
                key={method.title}
                className="gp-card goods-reveal"
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <div className="gp-card-num">
                  <span>[0{index + 1}]</span>
                </div>
                <div className="gp-card-icon">{method.icon}</div>
                <h3>{method.title}</h3>
                <p>{method.description}</p>
                <strong className="contact-value">{method.contact}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form + info */}
      <section id="contact-form" className="gp-section gp-gridbg">
        <div className="gp-inner contact-layout">
          <div className="gp-card contact-form-card goods-reveal">
            <div className="gp-eyebrow"><Asterisk /> Write to us</div>
            <h2 className="gp-h3">Send us a Message</h2>
            <p>We&apos;ll get back to you within 24 hours</p>

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="gp-grid gp-grid-2">
                <div className="gp-field">
                  <label htmlFor="contact-name">Full Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="gp-input"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div className="gp-field">
                  <label htmlFor="contact-email">Email Address *</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="gp-input"
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>

              <div className="gp-field">
                <label htmlFor="contact-company">Company</label>
                <input
                  id="contact-company"
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="gp-input"
                  placeholder="Your Company Name"
                />
              </div>

              <div className="gp-field">
                <label htmlFor="contact-message">Project Details *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={6}
                  className="gp-input"
                  placeholder="Tell us about your project, goals, timeline, and budget..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="gz-b gz-b-default contact-submit">
                Send Message <ArrowUpRight />
              </button>
            </form>
          </div>

          <div className="contact-side">
            <div className="gp-card goods-reveal">
              <h3>Quick Info</h3>
              <ul className="contact-info">
                <li>
                  <span className="gp-card-icon"><Zap /></span>
                  <div>
                    <h4>Response Time</h4>
                    <p>Within 2-4 hours</p>
                  </div>
                </li>
                <li>
                  <span className="gp-card-icon"><Briefcase /></span>
                  <div>
                    <h4>Free Consultation</h4>
                    <p>30-minute strategy call</p>
                  </div>
                </li>
                <li>
                  <span className="gp-card-icon"><Target /></span>
                  <div>
                    <h4>Project Timeline</h4>
                    <p>2-8 weeks typical</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="gp-card goods-reveal">
              <h3>Our Address</h3>
              <ul className="contact-info">
                <li>
                  <span className="gp-card-icon"><MapPin /></span>
                  <p>
                    First Floor, Office No. 01, Nerals House, <br />
                    Near Shyam Nagar Gurudwara, Opp. Krishna Mandir, <br />
                    Shyam Nagar, Raipur, <br />
                    Chhattisgarh – 492006
                  </p>
                </li>
              </ul>
            </div>

            <div className="gp-card goods-reveal">
              <h3>Office Hours</h3>
              <div className="contact-hours">
                <div>
                  <span>Monday - Friday</span>
                  <strong>10:00 AM - 6:00 PM</strong>
                </div>
                <div>
                  <span>Saturday</span>
                  <strong>10:00 AM - 6:00 PM</strong>
                </div>
                <div>
                  <span>Sunday</span>
                  <strong className="contact-closed">Closed</strong>
                </div>
              </div>
            </div>

            <div className="gp-card goods-reveal">
              <h3>Connect With Us</h3>
              <div className="contact-socials">
                {socials.map((social) => (
                  <a key={social.name} href="#" className="gz-b gz-b-outline">
                    {social.icon}
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <GoodsCta title="Rather just talk?" accent="Let's chat." text="Book a free 30-minute strategy call." />
      <Footer />
    </div>
  );
}
