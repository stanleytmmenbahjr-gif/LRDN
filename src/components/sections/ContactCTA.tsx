'use client';

import { Button } from '@/components/shared';
import { Container } from '@/components/shared';
import { Mail, MapPin, Phone, X } from 'lucide-react';
import { contactInfo } from '@/data/homepage';
import { ScrollAnimation } from '@/components/animations';
import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

emailjs.init('dLjLPDI1ktHKGwAuq');

export const ContactCTA: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formValues, setFormValues] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const formRef = useRef<HTMLFormElement | null>(null);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormValues((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formRef.current) return;
    setIsSending(true);
    setSubmitError('');

    emailjs
      .sendForm('service_pj2p3ej', 'template_7qkzmkf', formRef.current)
      .then(() => {
        setIsSubmitted(true);
        setFormValues({ name: '', email: '', subject: '', message: '' });
      })
      .catch(() => {
        setSubmitError('Unable to send your message. Please try again later.');
      })
      .finally(() => {
        setIsSending(false);
      });
  };

  return (
    <section className="py-20 bg-blue-950 text-white">
      <Container>
        <ScrollAnimation className="grid gap-12 lg:grid-cols-[1.4fr_1fr] items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Contact LRDN</p>
            <h2 className="mt-4 text-4xl font-bold">Partner with us to advance research and development.</h2>
            <p className="mt-4 text-lg text-slate-200 max-w-2xl leading-relaxed">
              Reach out for research collaboration, capacity building, and consultancy services tailored to Liberian development challenges.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl bg-white/10 p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">Address</p>
                <p className="mt-3 text-base text-white">{contactInfo.address}</p>
              </div>
              <div className="rounded-3xl bg-white/10 p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">Phone</p>
                <p className="mt-3 text-base text-white">{contactInfo.phone}</p>
              </div>
              <div className="rounded-3xl bg-white/10 p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">Email</p>
                <p className="mt-3 text-base text-white">{contactInfo.email}</p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-cyan-300/20 bg-white/10 p-10 shadow-2xl backdrop-blur-xl">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <MapPin className="h-6 w-6 text-cyan-300" />
                <p>{contactInfo.address}</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-6 w-6 text-cyan-300" />
                <p>{contactInfo.phone}</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-6 w-6 text-cyan-300" />
                <p>{contactInfo.email}</p>
              </div>
            </div>
            <Button className="mt-10 w-full justify-center" size="lg" onClick={() => setIsModalOpen(true)}>
              Contact Us
            </Button>
          </div>
        </ScrollAnimation>
      </Container>

      {isModalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4">
          <div className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-white text-slate-900 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Get in touch</p>
                <h3 className="mt-2 text-2xl font-semibold">Send us a message</h3>
              </div>
              <button
                type="button"
                className="rounded-full p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                onClick={() => {
                  setIsModalOpen(false);
                  setIsSubmitted(false);
                }}
                aria-label="Close contact form"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="px-6 py-8 sm:px-10">
              {isSubmitted ? (
                <div className="rounded-3xl bg-emerald-100 p-8 text-emerald-900 shadow-sm">
                  <h4 className="text-xl font-semibold">Thanks for reaching out!</h4>
                  <p className="mt-3 text-base leading-relaxed">
                    We’ve received your message and will get back to you soon.
                  </p>
                  <Button className="mt-8" onClick={() => setIsModalOpen(false)}>
                    Close
                  </Button>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="grid gap-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-sm font-medium text-slate-700">Name</span>
                      <input
                        name="name"
                        value={formValues.name}
                        onChange={handleInputChange}
                        required
                        className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        placeholder="Your name"
                      />
                    </label>
                    <label className="block">
                      <span className="text-sm font-medium text-slate-700">Email</span>
                      <input
                        type="email"
                        name="email"
                        value={formValues.email}
                        onChange={handleInputChange}
                        required
                        className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        placeholder="you@example.com"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="text-sm font-medium text-slate-700">Subject</span>
                    <input
                      name="subject"
                      value={formValues.subject}
                      onChange={handleInputChange}
                      required
                      className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      placeholder="How can we help you?"
                    />
                  </label>

                  <label className="block">
                    <span className="text-sm font-medium text-slate-700">Message</span>
                    <textarea
                      name="message"
                      value={formValues.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="mt-2 w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      placeholder="Tell us more about your inquiry."
                    />
                  </label>

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-slate-500">We’ll reply to your email as soon as possible.</p>
                    <Button type="submit" className="w-full sm:w-auto">
                      Send message
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
};
