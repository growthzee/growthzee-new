"use client";

import Navbar from "@/common/Navbar";
import Footer from "@/components/Footer";
import "./teams.css";
import { PageCover } from "@/components/goods";
import {
  ArrowRight,
  Asterisk,
  BookOpen,
  Coffee,
  Globe,
  Heart,
  Laptop,
  Linkedin,
  Quote,
  Users,
  Zap,
} from "lucide-react";

// --- Team Member Data ---
const teamMembers = [
  {
    id: 1,
    name: "Ashutosh Bhaskar",
    role: "CEO & Founder",
    image1:
      "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766740674/1746397814880_feewp0.jpg",
    image2:
      "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766740653/Screenshot_2025-11-24_161043_wyo9oj.png",
    linkedin: "https://www.linkedin.com/in/ashutosh864/",
  },
  {
    id: 2,
    name: "Pankaj Chandrawanshi",
    role: "Creative Head, Graphic Designer, 3D Artist",
    image1:
      "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766740460/pankaj_first_image_onjp1s.png",
    image2:
      "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766740462/pankaj_second_image_b2k4tc.png",
    linkedin:
      "https://www.linkedin.com/in/pankaj-kumar-chandrawanshi-672918316/",
  },
  {
    id: 3,
    name: "Ayan Pakhira",
    role: "Technical Head & Full-Stack Developer",
    image1:
      "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766740502/20251105_124328_rtzmaw.jpg",
    image2:
      "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766740539/20251109_092137_xmdh0q.jpg",
    linkedin: "https://www.linkedin.com/in/ayan-pakhira-93a18baa/",
  },
  {
    id: 4,
    name: "Ishika Tyagi",
    role: "HR Recuiter Team",
    image1:
      "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766740384/WhatsApp_Image_2025-12-09_at_3.16.12_PM_ulpopd.jpg",
    image2:
      "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766740384/WhatsApp_Image_2025-12-09_at_3.16.11_PM_knmlgr.jpg",
    linkedin: "https://www.linkedin.com/in/ishika-tyagi23",
  },

  {
    id: 6,
    name: "Ashee Agrawal",
    role: "SEO executive",
    image1:
      "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766741137/IMG_7726_qzu1qi.jpg",
    image2:
      "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766740624/IMG_8081_p3jvg8.jpg",
    linkedin: "https://www.linkedin.com/in/ashee-agrawal-36805622b",
  },
  {
    id: 7,
    name: "Arindam Biswas",
    role: "Senior Video Editor",
    image1:
      "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766740670/IMG_20251115_104356_iqgfci.jpg",
    image2:
      "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766740673/IMG_20251116_160414_1_tmxh3i.jpg",
    linkedin: "https://www.linkedin.com/in/arindam-biswas-272813243",
  },

  {
    id: 10,
    name: "Ritik Singh",
    role: "Senior Graphic Designer ",
    image1:
      "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766740453/1001486856_1_giq0c8.jpg",
    image2:
      "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766740454/IMG_20251124_160605_1_cxezs8.png",
    linkedin: "https://www.linkedin.com/in/ritik-kumar-85828a343",
  },

  {
    id: 12,
    name: "Ankit Patel",
    role: "Junior Video Editor",
    image1:
      "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766740659/Screenshot_20251124_144632_Gallery_pqmbmq.jpg",
    image2:
      "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766740658/20250320_063646_acy5k5.jpg",
    linkedin: "#",
  },
  {
    id: 13,
    name: "Tanisha Yadav",
    role: "Influencer coordinator",
    image1:
      "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766740384/WhatsApp_Image_2025-12-09_at_3.12.20_PM_bkppfi.jpg",
    image2:
      "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766740384/WhatsApp_Image_2025-12-09_at_3.12.19_PM_ephtho.jpg",
    linkedin: "#",
  },
];

const cultureImages = [
  "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766742156/Artboard_1_zcykb9.jpg?q=80&w=2070&auto=format&fit=crop",
  "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766742157/Artboard_2_p6p4cq.jpg?q=80&w=2070&auto=format&fit=crop",
  "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766742160/Artboard_3_gggsrl.jpg?q=80&w=2032&auto=format&fit=crop",
  "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766742163/Artboard_4_tpgiqr.jpg?q=80&w=2070&auto=format&fit=crop",
  "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766742171/Artboard_7_j4xfyt.jpg?q=80&w=1974&auto=format&fit=crop",
];

const values = [
  {
    icon: <Zap />,
    title: "Speed Matters",
    text: "We move fast and break things, but we fix them even faster. In digital, slow is dead.",
  },
  {
    icon: <Heart />,
    title: "Client Obsession",
    text: "We treat your business like it's our own. Your P&L is our scorecard.",
  },
  {
    icon: <Users />,
    title: "Radical Truth",
    text: "No fluff. No jargon. Just honest data and transparent strategies that work.",
  },
];

const perks = [
  {
    icon: <Globe />,
    title: "Remote First",
    desc: "Work from anywhere. Bali, Berlin, or your bedroom.",
  },
  {
    icon: <Laptop />,
    title: "Top Gear",
    desc: "Latest MacBooks and 4K monitors for everyone.",
  },
  {
    icon: <Coffee />,
    title: "Unlimited PTO",
    desc: "We trust you to manage your time and energy.",
  },
  {
    icon: <BookOpen />,
    title: "Learning Budget",
    desc: "$2000/yr stipend for courses and conferences.",
  },
];

const stats = [
  { value: "15+", label: "Countries" },
  { value: "100%", label: "Remote" },
  { value: "4.9", label: "Glassdoor" },
  { value: "24/7", label: "Collaboration" },
];

export default function Teams() {
  return (
    <div className="goods-page">
      <Navbar />

      <PageCover
        kicker="Our Team"
        breadcrumb="GrowthZee / Team"
        clip={6} variant="mosaic"
        title={
          <>
            Meet the <em>experts.</em>
          </>
        }
        description="A collective of creative minds and technical wizards dedicated to your success. We bring passion, expertise, and innovation to every project."
      />

      {/* Team grid */}
      <section className="gp-section">
        <div className="gp-inner">
          <div className="gp-head">
            <div>
              <div className="gp-eyebrow goods-reveal"><Asterisk /> The people</div>
              <h2 className="gp-h2 goods-reveal">
                Good people, <em>great work.</em>
              </h2>
            </div>
          </div>
          <div className="gp-grid gp-grid-3">
            {teamMembers.map((member, i) => (
              <div key={member.id} className="teams-card goods-reveal" style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
                <div className="teams-photo">
                  <img src={member.image1} alt={member.name} />
                  <img src={member.image2} alt={member.name} />
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gz-b gz-b-default"
                  >
                    Visit Profile <Linkedin size={16} />
                  </a>
                </div>
                <div className="gp-media-caption">
                  <div>
                    <h3>{member.name}</h3>
                    <p>{member.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder's vision */}
      <section className="gp-section gp-dark gp-rounded">
        <div className="gp-inner gp-split">
          <div className="teams-founder goods-reveal">
            <img
              src="https://res.cloudinary.com/dbtmhiwij/image/upload/v1766740674/1746397814880_feewp0.jpg"
              alt="Ashutosh Bhaskar - Founder & CEO"
            />
            <span className="product-tag">The Founder</span>
          </div>
          <div className="goods-reveal">
            <div className="gp-eyebrow"><Quote /> Founder&apos;s vision</div>
            <h2 className="gp-h2">
              Obsessed with <em>impact.</em>
            </h2>
            <p className="teams-quote">
              &quot;As CEO of Lecomake, I build scalable technology and digital systems. Through Growthzee, I work
              closely with new and emerging D2C brand owners to turn products into profitable brands. One focuses on
              building the foundation. The other focuses on accelerating growth. Together, they exist for one purpose —
              measurable, sustainable impact.&quot;
            </p>
            <h4 className="gp-h3">Ashutosh Bhaskar</h4>
            <p className="gp-muted" style={{ fontSize: 13, textTransform: "uppercase", marginTop: 6 }}>
              CEO — Lecomake Pvt. Ltd.
              <br />
              Founder — Growthzee
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="gp-section gp-gridbg">
        <div className="gp-inner">
          <div className="gp-head-center">
            <div className="gp-eyebrow goods-reveal"><Asterisk /> Values</div>
            <h2 className="gp-h2 goods-reveal">
              Our <span className="gp-tilt">DNA.</span>
            </h2>
            <p className="gp-lead goods-reveal">What drives us to push boundaries every single day.</p>
          </div>
          <div className="gp-grid gp-grid-3">
            {values.map((item, i) => (
              <div key={item.title} className="gp-card goods-reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="gp-card-num">
                  <span>[0{i + 1}]</span>
                </div>
                <div className="gp-card-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture gallery */}
      <section className="gp-section">
        <div className="gp-head-center">
          <div className="gp-eyebrow goods-reveal"><Asterisk /> Culture</div>
          <h2 className="gp-h2 goods-reveal">
            More Than <em>Just Work.</em>
          </h2>
          <p className="gp-lead goods-reveal">Behind the screens, we are travelers, gamers, and creators.</p>
        </div>
        <div className="gp-marquee">
          <div className="gp-marquee-track">
            {[...cultureImages, ...cultureImages].map((img, i) => (
              <div key={i} className="teams-culture">
                <img src={img} alt="Culture" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="gp-section gp-dark gp-rounded">
        <div className="gp-inner">
          <div className="gp-head">
            <div>
              <div className="gp-eyebrow goods-reveal"><Asterisk /> Perks</div>
              <h2 className="gp-h2 goods-reveal">
                Why <em>We Stay.</em>
              </h2>
              <p className="gp-lead goods-reveal">We take care of our people so they can take care of the work.</p>
            </div>
          </div>
          <div className="gp-grid gp-grid-4">
            {perks.map((perk, i) => (
              <div key={perk.title} className="gp-card goods-reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="gp-card-icon">{perk.icon}</div>
                <h3>{perk.title}</h3>
                <p>{perk.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="gp-section gp-section-tight">
        <div className="gp-inner gp-stats">
          {stats.map((s, i) => (
            <div key={s.label} className="gp-stat goods-reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Join us */}
      <section className="gp-cta">
        <span>Careers</span>
        <h2 className="goods-reveal">
          Build the future
          <br />
          <em>with us.</em>
        </h2>
        <p>
          We are always looking for extraordinary talent. If you&apos;re ready to do the best work of your life,
          let&apos;s talk.
        </p>
        <button className="gz-b gz-b-default">
          View Open Roles <ArrowRight size={18} />
        </button>
      </section>

      <Footer />
    </div>
  );
}
