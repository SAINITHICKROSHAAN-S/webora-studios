import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Plus } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '', business_name: '', email: '', service_needed: '', budget_range: '', message: ''
  });
  const [status, setStatus] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) setStatus('success');
      else { setStatus('error'); setErrorMsg('Server rejected the request.'); }
    } catch {
      setStatus('error');
      setErrorMsg('Network error.');
    }
  };

  if (status === 'success') {
    return (
      <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="container text-center" style={{ paddingTop: '200px', minHeight: '100vh' }}>
        <motion.div variants={fadeUp} className="max-w-md mx-auto">
          <div className="mb-8 flex justify-center">
            <div style={{ padding: '24px', background: 'var(--bg-secondary)', borderRadius: '50%' }}>
              <Mail size={48} color="var(--primary)" />
            </div>
          </div>
          <motion.h1 className="heading-section mb-6">Message Received</motion.h1>
          <motion.p className="text-body text-secondary mb-10 leading-relaxed">
            Thank you, {formData.name}. We've received your inquiry and will be in touch within 24 hours.
          </motion.p>
          <motion.button className="btn btn-primary" onClick={() => window.location.href = '/' }>
            Return Home
          </motion.button>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="section-pad bg-grid" style={{ minHeight: '100vh', background: 'linear-gradient(135deg, var(--bg-color), var(--bg-secondary))' }}>
      <div className="container relative z-10">
        <motion.div variants={fadeUp} className="max-w-4xl mx-auto mb-20 text-center">
          <span className="step-ultra-text mb-6">Contact us</span>
          <h1 className="heading-hero mb-8 tracking-tighter" style={{ fontSize: '88px', lineHeight: '1.05', fontWeight: 900 }}>Get in touch.</h1>
          <p className="text-secondary leading-relaxed mx-auto mt-6" style={{ fontSize: '24px', maxWidth: '600px', fontWeight: 400 }}>
            We'll get back to you within 24 hours to discuss your project.
          </p>
        </motion.div>
        
        <motion.div variants={fadeUp} className="max-w-4xl mx-auto">
          <div className="card-glass" style={{ padding: '80px 64px' }}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
              <div>
                <label className="label-ultra">Your Name</label>
                <input required className="input-ultra" type="text" name="name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} placeholder="Full Name" />
              </div>
              
              <div>
                <label className="label-ultra">Email Address</label>
                <input required className="input-ultra" type="email" name="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} placeholder="hello@company.com" />
              </div>
              
              <div className="select-wrapper">
                <label className="label-ultra">Service needed</label>
                <select required className="input-ultra" name="service_needed" value={formData.service_needed} onChange={e => setFormData({ ...formData, service_needed: e.target.value })} style={{ appearance: 'none', cursor: 'pointer' }}>
                  <option value="" disabled>Select service</option>
                  <option value="Website">Modern Websites</option>
                  <option value="AI">AI Chatbots</option>
                  <option value="Automation">Business Automation</option>
                </select>
                <Plus size={20} className="select-icon" style={{ top: '65%' }} />
              </div>
              
              <div className="select-wrapper">
                <label className="label-ultra">Budget</label>
                <select required className="input-ultra" name="budget_range" value={formData.budget_range} onChange={e => setFormData({ ...formData, budget_range: e.target.value })} style={{ appearance: 'none', cursor: 'pointer' }}>
                  <option value="" disabled>Select budget</option>
                  <option value="under_50k">Under ₹50k</option>
                  <option value="50k_100k">₹50k - ₹1.5L</option>
                  <option value="100k+">₹1.5L+</option>
                </select>
                <Plus size={20} className="select-icon" style={{ top: '65%' }} />
              </div>
              
              <div>
                <label className="label-ultra">Project details</label>
                <textarea required className="input-ultra" name="message" value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} placeholder="Tell us about your project..." rows="6" style={{ resize: 'none', borderRadius: '32px' }} />
              </div>
              
              {status === 'error' && (
                <motion.p className="text-red-600 font-semibold text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  {errorMsg || 'Something went wrong. Please try again.'}
                </motion.p>
              )}
              
              <div className="mt-8">
                <button disabled={status === 'loading'} type="submit" className="btn-ultra-lg">
                  {status === 'loading' ? 'Sending...' : 'Send message'}
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Contact;
