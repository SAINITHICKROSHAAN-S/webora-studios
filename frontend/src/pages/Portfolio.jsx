import React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const Portfolio = () => {
  const projects = [
    { title: 'Restaurant Concept', desc: 'Digital menu and table reservations.', img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80' },
    { title: 'Gym Concept', desc: 'Membership conversions and scheduling.', img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80' },
    { title: 'Apparel Concept', desc: 'Minimalist eCommerce storefront.', img: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e07?auto=format&fit=crop&w=1200&q=80' },
    { title: 'Creative Showcase', desc: 'High-end personal portfolio.', img: 'https://images.unsplash.com/photo-1507238692062-5a0245a40bb5?auto=format&fit=crop&w=1200&q=80' }
  ];

  return (
    <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="portfolio-page bg-grid" style={{ paddingTop: '160px', minHeight: '100vh', paddingBottom: '120px' }}>
      <section className="container mb-24 text-center">
        <motion.h1 variants={fadeUp} className="heading-hero mb-8">Selected <span style={{ color: 'var(--primary)' }}>Case Studies.</span></motion.h1>
        <motion.p variants={fadeUp} className="text-body text-secondary max-w-xl mx-auto leading-relaxed">
          Explore our recent digital products blending premium aesthetics with precision-engineered code.
        </motion.p>
      </section>

      <section className="container">
        <motion.div variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-24">
          {projects.map((p, i) => (
            <motion.div 
              variants={fadeUp} 
              key={i} 
              className={`portfolio-premium-card group ${i % 3 === 0 ? 'md:col-span-12' : 'md:col-span-6'}`}
            >
              <div 
                className="port-img-wrap relative" 
                style={{ 
                  aspectRatio: i % 3 === 0 ? '21/9' : '16/10', 
                  borderRadius: '48px', 
                  overflow: 'hidden', 
                  border: 'none', 
                  background: 'var(--bg-secondary)', 
                  boxShadow: '0 40px 100px rgba(0,0,0,0.1)' 
                }}
              >
                <motion.img 
                  whileHover={{ scale: 1.05 }} 
                  transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }} 
                  src={p.img} alt={p.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-700 pointer-events-none" />
              </div>
              <div className="port-content mt-12 px-4">
                <div className="flex justify-between items-end gap-10">
                   <div className="flex-1">
                      <h2 className="heading-sub mb-4 tracking-tighter" style={{ fontSize: i % 3 === 0 ? '56px' : '42px', lineHeight: '1.1' }}>{p.title}</h2>
                      <p className="text-secondary text-body max-w-xl" style={{ fontSize: '20px', opacity: 0.8 }}>{p.desc}</p>
                   </div>
                   <div className="hidden md:flex">
                      <div className="w-16 h-16 rounded-full border border-divider flex items-center justify-center group-hover:bg-black group-hover:border-black transition-all duration-500">
                         <Plus size={24} className="group-hover:text-white transition-all duration-500" />
                      </div>
                   </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </motion.div>
  );
};

export default Portfolio;
