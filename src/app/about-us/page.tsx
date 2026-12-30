"use client";
import Navbar from "@/common/Navbar";
import Footer from "@/components/Footer";
import { GoodsCta, PageCover, callLink } from "@/components/goods";
import { Asterisk, Compass, Eye, Gem, Globe } from "lucide-react";
import "./about-us.css";

const commitments = [
  {
    title: "EXPERIENCE",
    percen: "5+",
    dec: "Years of experience in web development and design, delivering cutting-edge solutions that exceed expectations.",
  },
  {
    title: "INNOVATION",
    percen: "100%",
    dec: "We stay ahead of the curve, embracing new technologies and methodologies to deliver innovative solutions.",
  },
  {
    title: "PROJECTS",
    percen: "200+",
    dec: "Successfully completed over 200 projects, ranging from small business websites to enterprise applications.",
  },
  {
    title: "CLIENTS",
    percen: "150+",
    dec: "We've had the privilege of working with over 150 clients worldwide, building lasting partnerships and trust.",
  },
];

const achievements = [
  {
    title: "AWARDS WON",
    percen: "15+",
    dec: "Industry awards and recognitions for outstanding innovation, design excellence, and client satisfaction.",
  },
  {
    title: "CLIENT RATING",
    percen: "5.0★",
    dec: "Perfect 5-star rating maintained across all review platforms, reflecting our commitment to quality service.",
  },
  {
    title: "SUCCESS RATE",
    percen: "98%",
    dec: "Project success rate with on-time delivery, meeting requirements, and exceeding client expectations.",
  },
  {
    title: "RETENTION",
    percen: "92%",
    dec: "Client retention rate showcasing long-term partnerships and continued trust in our services and expertise.",
  },
];

function StatCard({ title, percen, dec, i }: { title: string; percen: string; dec: string; i: number }) {
  return (
    <div className="gp-card about-stat goods-reveal" style={{ transitionDelay: `${i * 80}ms` }}>
      <div className="gp-card-num">
        <span>{title}</span>
        <span>[0{i + 1}]</span>
      </div>
      <strong>{percen}</strong>
      <p>{dec}</p>
    </div>
  );
}

export default function AboutUsPage() {
  return (
    <div className="goods-page" id="about">
      <Navbar />
      <PageCover
        kicker="About us"
        breadcrumb="GrowthZee / About"
        source={{ video: "/home/about-us.mp4", poster: "/home/about-us.jpg" }}
        variant="split"
        title={
          <>
            We Are <em>Passionate Creators</em> Dedicated to Bringing Your <em>Vision</em> to Life.
          </>
        }
        primary={{ label: "Book a free call", href: callLink }}
        secondary={{ label: "Meet the team", href: "/teams" }}
      />

      {/* Stats */}
      <section className="gp-section">
        <div className="gp-inner">
          <div className="gp-head">
            <div>
              <div className="gp-eyebrow goods-reveal"><Asterisk /> In numbers</div>
              <h2 className="gp-h2 goods-reveal">
                Our <em>commitment</em>
              </h2>
            </div>
          </div>
          <div className="gp-grid gp-grid-4">
            {commitments.map((c, i) => (
              <StatCard key={c.title} {...c} i={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="gp-section gp-dark gp-rounded">
        <div className="gp-inner">
          <div className="gp-head-center">
            <div className="gp-eyebrow goods-reveal"><Asterisk /> Who we are</div>
            <h2 className="gp-h2 goods-reveal">
              About Our <em>Journey</em>
            </h2>
          </div>
          <div className="gp-split">
            <div className="about-journey goods-reveal">
              <p>
                Founded with a vision to <em>transform the digital landscape</em>, we are a team of passionate
                creators, developers, and strategists who believe in the power of <em>innovative design</em> and
                cutting-edge technology.
              </p>
              <p>
                Our journey began with a simple yet powerful belief: every business deserves a{" "}
                <em>digital presence</em> that truly represents their unique value proposition and drives{" "}
                <em>meaningful results</em>.
              </p>
              <p>
                Today, we continue to <em>push boundaries</em>, combining creativity with technical expertise to
                deliver solutions that not only look stunning but perform <em>exceptionally</em> across all platforms
                and devices.
              </p>
            </div>
            <div className="gp-grid">
              <div className="gp-card goods-reveal">
                <div className="gp-card-icon"><Compass /></div>
                <h3>Our Mission</h3>
                <p>
                  To empower businesses with digital solutions that drive growth, enhance user experience, and create
                  lasting impact in their respective industries.
                </p>
              </div>
              <div className="gp-card goods-reveal" style={{ transitionDelay: "80ms" }}>
                <div className="gp-card-icon"><Eye /></div>
                <h3>Our Vision</h3>
                <p>
                  To be the leading force in digital innovation, setting new standards for excellence in web
                  development and design while fostering long-term partnerships.
                </p>
              </div>
              <div className="gp-card goods-reveal" style={{ transitionDelay: "160ms" }}>
                <div className="gp-card-icon"><Gem /></div>
                <h3>Our Values</h3>
                <p>
                  Innovation, quality, integrity, and collaboration form the foundation of everything we do, ensuring
                  exceptional results for every client.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="gp-section gp-gridbg">
        <div className="gp-inner">
          <div className="gp-head-center">
            <div className="gp-eyebrow goods-reveal"><Asterisk /> Recognition</div>
            <h2 className="gp-h2 goods-reveal">
              Our <span className="gp-tilt">Achievements</span>
            </h2>
            <p className="gp-lead goods-reveal">
              Recognition and awards that showcase our commitment to excellence and innovation.
            </p>
          </div>
          <div className="gp-grid gp-grid-4">
            {achievements.map((c, i) => (
              <StatCard key={c.title} {...c} i={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Global partners + map */}
      <section className="gp-section">
        <div className="gp-inner">
          <div className="gp-head-center">
            <div className="gp-eyebrow goods-reveal"><Globe /> Worldwide</div>
            <h2 className="gp-h2 goods-reveal">
              Our <em>Global Partners</em>
            </h2>
          </div>
          <div className="about-map goods-reveal" role="img" aria-label="Map of our global partners" />
        </div>
      </section>

      <GoodsCta title="Let's build your" accent="vision together." />
      <Footer />
    </div>
  );
}
