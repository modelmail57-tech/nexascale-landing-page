import { useState } from 'react';

export default function App() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('Message sent successfully! We will contact you within 24 hours.');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus(data.error || 'Something went wrong.');
      }
    } catch (err) {
      setStatus('Unable to connect to server. Please make sure the backend is running.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Navigation Bar */}
      <nav className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
        <span className="text-2xl font-extrabold text-indigo-600 tracking-tight">NexaScale</span>
        <div className="hidden md:flex space-x-8 text-sm font-medium text-slate-600">
          <a href="#features" className="hover:text-indigo-600 transition">Features</a>
          <a href="#pricing" className="hover:text-indigo-600 transition">Pricing</a>
          <a href="#contact" className="hover:text-indigo-600 transition">Contact</a>
        </div>
        <a href="#contact" className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition shadow-sm">
          Get Started
        </a>
      </nav>

      {/* Hero Section */}
      <header className="max-w-4xl mx-auto px-6 py-20 text-center">
        <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider">
          Digital Growth Agency
        </span>
        <h1 className="mt-6 text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
          Turn Your Website Visitors Into <span className="text-indigo-600">Paying Clients</span>
        </h1>
        <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          We design and develop blazing-fast, high-converting web applications engineered to grow your revenue and elevate your brand.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <a href="#contact" className="bg-indigo-600 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-indigo-700 transition shadow-md">
            Book a Free Consultation
          </a>
          <a href="#features" className="bg-white text-slate-700 border border-slate-300 px-8 py-3.5 rounded-lg font-semibold hover:bg-slate-100 transition">
            Explore Services
          </a>
        </div>
      </header>

      {/* Features Section */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-slate-900">Built for Performance & Conversion</h2>
          <p className="text-slate-500 mt-2">Everything you need to launch and scale online.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: 'Ultra-Fast Load Speeds', desc: 'Engineered with React and modern architecture so your visitors never bounce due to slow loading.' },
            { title: '100% Mobile Responsive', desc: 'Flawless user experience across smartphones, tablets, laptops, and large desktop monitors.' },
            { title: 'Full-Stack Backend Ready', desc: 'Powered by Node.js to securely capture leads, process inquiries, and integrate with your tools.' },
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition">
              <div className="w-11 h-11 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center font-bold text-lg mb-5">
                0{idx + 1}
              </div>
              <h3 className="text-xl font-bold mb-2 text-slate-900">{item.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="bg-slate-900 text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-3">Simple, Transparent Pricing</h2>
          <p className="text-slate-400 mb-12">No hidden fees. Choose the plan that matches your business goals.</p>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            {[
              { tier: 'Starter', price: '$49', features: ['Single-Page Responsive Layout', 'Mobile & Tablet Optimization', '3-Day Fast Delivery'] },
              { tier: 'Growth', price: '$99', features: ['Complete 5-Section Landing Page', 'Working Lead Capture Form', 'Speed & SEO Optimization'], popular: true },
              { tier: 'Scale', price: '$179', features: ['Custom UI Interactions', 'Node.js Backend & API Setup', 'Live Cloud Deployment'] },
            ].map((plan, idx) => (
              <div key={idx} className={`p-8 rounded-2xl ${plan.popular ? 'bg-indigo-600 ring-2 ring-indigo-400 shadow-xl' : 'bg-slate-800'}`}>
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">{plan.tier}</h3>
                  {plan.popular && <span className="bg-white text-indigo-600 text-xs font-bold px-2.5 py-0.5 rounded-full">MOST POPULAR</span>}
                </div>
                <p className="text-4xl font-extrabold my-5">{plan.price}</p>
                <ul className="space-y-3 text-sm text-slate-200 mb-8">
                  {plan.features.map((f, i) => <li key={i}>✓ {f}</li>)}
                </ul>
                <a href="#contact" className="block text-center bg-white text-slate-900 py-3 rounded-lg font-semibold hover:bg-slate-100 transition">
                  Choose {plan.tier}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="max-w-xl mx-auto px-6 py-20">
        <div className="bg-white p-8 md:p-10 rounded-2xl shadow-md border border-slate-100">
          <h2 className="text-2xl font-bold text-center mb-2">Start Your Project Today</h2>
          <p className="text-slate-500 text-sm text-center mb-6">Send us your project details and get a free quote within 24 hours.</p>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:border-indigo-600 text-sm"
            />
            <input
              type="email"
              placeholder="Work Email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:border-indigo-600 text-sm"
            />
            <textarea
              placeholder="Tell us about your project goals..."
              rows="4"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:border-indigo-600 text-sm"
            />
            <button type="submit" className="w-full bg-indigo-600 text-white py-3.5 rounded-lg font-semibold hover:bg-indigo-700 transition shadow-sm">
              Send Inquiry
            </button>
          </form>
          {status && <p className="mt-4 text-center text-sm font-medium text-indigo-600">{status}</p>}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 text-slate-500 text-sm border-t border-slate-200">
        © {new Date().getFullYear()} NexaScale Digital. All rights reserved.
      </footer>
    </div>
  );
}