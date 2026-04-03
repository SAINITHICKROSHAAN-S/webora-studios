import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Search, PenTool, Code, Rocket } from 'lucide-react';
import './Home.css';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const Home = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    { q: "How long does a website take?", a: "Most projects are completed within 3 to 7 days, depending on technical complexity and feature scope." },
    { q: "Do you integrate with AI models?", a: "Yes, we specialize in building custom wrappers and autonomous agents using OpenAI, Anthropic, and local LLMs." },
    { q: "Is maintenance included?", a: "We provide 30 days of complimentary post-launch support to ensure your systems are scaling correctly." },
    { q: "Will the site be mobile-ready?", a: "Every platform we build uses a mobile-first responsive architecture as a baseline standard." }
  ];

  return (
    <div className="home-premium bg-grid">
      
      {/* SECTION 1: HERO (CENTERED APPLE STYLE) */}
      <section className="hero-premium">
        <div className="container relative z-10 w-full">
          <motion.div 
            initial="hidden" animate="visible" variants={staggerContainer}
            className="flex flex-col items-center text-center"
          >
            <motion.h1 variants={fadeUp} className="heading-hero" style={{ marginBottom: '48px' }}>
              We build modern websites <br/> and AI tools that help <span style={{ color: 'var(--primary)' }}>your business grow.</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-body text-secondary max-w-2xl leading-relaxed" style={{ fontSize: '24px', marginBottom: '80px', opacity: 0.7 }}>
              Professional websites and smart automation solutions. Simple digital solutions for modern businesses.
            </motion.p>
            <motion.div variants={fadeUp} className="flex gap-8 justify-center items-center">
              <Link to="/request-project" className="btn-primary-lg" style={{ padding: '24px 60px' }}>Start your project</Link>
              <Link to="/services" className="btn-secondary" style={{ padding: '24px 60px', borderRadius: 'var(--radius-btn)', fontSize: '18px', fontWeight: '700' }}>View services</Link>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
            className="hero-main-visual mx-auto"
            style={{ marginTop: '160px' }} /* Increased spacing for mega-hero feel */
          >
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80" 
              alt="Webora Architectural Intelligence" 
              style={{ borderRadius: '48px', boxShadow: '0 40px 100px rgba(0,0,0,0.1)' }}
            />
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: SERVICES (REFINED GRID) */}
      <section className="section-pad" style={{ background: 'white' }}>
        <div className="container">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
            className="flex flex-col items-center text-center mb-32"
          >
            <motion.h2 variants={fadeUp} className="heading-section">
              Our Services
            </motion.h2>
            <motion.p variants={fadeUp} className="text-body text-secondary max-w-xl">
              Professional websites and smart tools designed to help your business succeed.
            </motion.p>
          </motion.div>
          
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer}
            className="grid-2-col"
            style={{ gap: '64px' }}
          >
            {[
              { title: "Modern Websites", desc: "Professional websites designed to attract customers." },
              { title: "AI Automation", desc: "Automate repetitive work and save time using AI tools." },
              { title: "AI Chatbots", desc: "Chatbots that automatically answer customer questions." },
              { title: "Business Automation", desc: "Automate WhatsApp, email, and CRM tasks." }
            ].map((srv, idx) => (
              <motion.div variants={fadeUp} key={idx} className="card-glass text-center">
                <div className="mb-8 flex justify-center">
                   <div style={{ width: '64px', height: '64px', borderRadius: '24px', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                      <Plus size={32} />
                   </div>
                </div>
                <h3 className="heading-sub mb-4" style={{ fontSize: '32px' }}>{srv.title}</h3>
                <p className="text-secondary text-body" style={{ fontSize: '19px', lineHeight: '1.6' }}>{srv.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECTION 3: MIDNIGHT FEATURE (HIGH CONTRAST) */}
      <section className="feature-dark-section">
        <div className="container text-center relative z-10">
          <motion.h2 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="heading-section mb-16 feature-dark-text mx-auto"
            style={{ maxWidth: '600px' }}
          >
            Built for modern businesses.
          </motion.h2>
          
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
            className="grid-4-col text-center"
          >
            {[
              "Fast delivery",
              "AI powered",
              "Modern design",
              "Mobile friendly"
            ].map((ft, i) => (
              <motion.div variants={fadeUp} key={i} className="feature-dark-item">
                <h4 className="font-weight-bold text-body feature-dark-text" style={{ fontSize: '20px' }}>{ft}</h4>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECTION 4: SHOWCASE (PORTFOLIO) */}
      <section className="section-pad" style={{ background: 'white' }}>
        <div className="container">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-16">
            <h2 className="heading-section text-left mb-4">Selected Showcase</h2>
          </motion.div>
          
          <div className="grid-2-col" style={{ gap: '80px' }}>
            {[
              { title: "Restaurant Concept", desc: "Digital Strategy.", img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80" },
              { title: "Gym Architecture", desc: "Membership Growth.", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80" },
              { title: "Clothing House", desc: "Premium eCommerce.", img: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e07?auto=format&fit=crop&w=1200&q=80" },
              { title: "Modern Portfolio", desc: "Creative Identity.", img: "https://images.unsplash.com/photo-1507238692062-5a0245a40bb5?auto=format&fit=crop&w=1200&q=80" }
            ].map((work, idx) => (
              <motion.div 
                key={idx} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                className="portfolio-premium-card"
              >
                <div className="port-img-wrap" style={{ borderRadius: '24px', border: 'none' }}>
                  <motion.img 
                    whileHover={{ scale: 1.05 }} 
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} 
                    src={work.img} alt={work.title} 
                  />
                </div>
                <div className="mt-10">
                  <h3 className="heading-sub mb-2" style={{ fontSize: '32px' }}>{work.title}</h3>
                  <p className="text-secondary" style={{ fontSize: '18px' }}>{work.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: FRAMEWORK (PROCESS) */}
      <section className="section-pad" style={{ background: 'var(--bg-secondary)', borderRadius: '80px 80px 0 0' }}>
        <div className="container">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="heading-section mb-32">
            Our Process
          </motion.h2>
          
          <div className="process-timeline" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '64px' }}>
            {[
              { title: "Understanding", desc: "Understanding your requirement.", icon: Search },
              { title: "Designing", desc: "Designing your solution.", icon: PenTool },
              { title: "Developing", desc: "Developing your project.", icon: Code },
              { title: "Launching", desc: "Launching successfully.", icon: Rocket }
            ].map((step, idx) => (
              <motion.div key={idx} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="process-step">
                <div className="mb-10 flex items-center gap-4">
                   <div style={{ width: '72px', height: '72px', borderRadius: '24px', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', color: 'var(--primary)' }}>
                      <step.icon size={28} />
                   </div>
                   <div style={{ flex: 1, height: '1.5px', background: 'var(--divider)', opacity: 0.5 }}></div>
                </div>
                <h4 className="heading-sub mb-4" style={{ fontSize: '28px' }}>{step.title}</h4>
                <p className="text-secondary" style={{ fontSize: '18px', lineHeight: '1.65', opacity: 0.8 }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: FAQ */}
      <section className="section-pad" style={{ background: 'white' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="heading-section mb-20">
            Intelligence FAQ
          </motion.h2>
          <div className="flex flex-col">
            {faqs.map((f, i) => (
              <motion.div 
                key={i} 
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="faq-item-premium"
              >
                <button 
                  className="faq-head flex justify-between items-center"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <h3 className="faq-q">{f.q}</h3>
                  <div className="faq-icon-wrap" style={{ transform: openFaq === i ? 'rotate(45deg)' : 'none' }}>
                    <Plus size={24} color="var(--primary)" />
                  </div>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-10 text-secondary leading-relaxed" style={{ fontSize: '20px', maxWidth: '800px' }}>{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: FINAL CTA (EXPANDED) */}
      <section className="bg-grid" style={{ background: 'var(--bg-dark)', color: 'white', padding: '240px 0', borderRadius: '80px 80px 0 0' }}>
        <div className="container text-center">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="max-w-4xl mx-auto">
              <h2 className="heading-hero mb-16" style={{ fontSize: '88px', color: 'white', letterSpacing: '-0.05em', lineHeight: '1.0' }}>Ready to <br/> grow your <span style={{ opacity: 0.3 }}>Business?</span></h2>
              <Link to="/request-project" className="btn-primary-lg" style={{ background: 'white', color: 'black', padding: '24px 80px' }}>
                Get started
              </Link>
            </motion.div>
        </div>
      </section>

    </div>
  );
};

export default Home;
