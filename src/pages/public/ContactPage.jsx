import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import api from '../../api/axios';
import PageHeader from '../../components/layout/PageHeader';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.message) {
      toast.error('Please enter your name and message.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await api.post('/public/contact', form);
      toast.success(res.data.message || 'Message sent successfully!');
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send message');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeader title="Contact" breadcrumb="Contact" />
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h6 className="text-primary text-xs sm:text-sm font-semibold uppercase tracking-[5px] mb-2">
              Contact
            </h6>
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal">
              Contact For Any Query
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-lg shadow-sm p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded bg-primary text-white flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h5 className="font-semibold text-charcoal mb-1">
                  Call to ask any question
                </h5>
                <p className="text-sm text-primary font-medium">
                  Ph: 0487-2332017, 9446035530, 9446035531
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded bg-primary text-white flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h5 className="font-semibold text-charcoal mb-1">Email us</h5>
                <p className="text-sm text-primary font-medium break-all">
                  christvillapoorhomes@gmail.com
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded bg-primary text-white flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h5 className="font-semibold text-charcoal mb-1">Visit our office</h5>
                <p className="text-sm text-primary font-medium">
                  Christ Villa Poor Homes, Ramavarmapuram (P.O), Thrissur-680631,
                  Kerala, India.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-lg shadow-md p-6 sm:p-8 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-primary text-sm text-charcoal"
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email *"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-primary text-sm text-charcoal"
                  required
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-primary text-sm text-charcoal"
                />
                <input
                  type="text"
                  placeholder="Subject *"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-primary text-sm text-charcoal"
                  required
                />
              </div>
              <textarea
                rows={5}
                placeholder="Message *"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-primary text-sm text-charcoal"
                required
              />
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-3 rounded transition disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>

            <div className="bg-white rounded-lg shadow-md overflow-hidden min-h-[380px]">
              <iframe
                title="Christ Villa Poor Home Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62763.481166726066!2d76.18944534136732!3d10.522896480144201!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba7efaae7db3b93%3A0x9169648d5a37c5e3!2sChrist%20Villa%20Poor%20Home!5e0!3m2!1sen!2sin!4v1690623582432!5m2!1sen!2sin"
                className="w-full h-full min-h-[380px] border-0"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
