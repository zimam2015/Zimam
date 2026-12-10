import { FormEvent, useEffect, useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';
import { OperationType, db, handleFirestoreError } from '../firebase';
import { TranslationPack } from '../i18n/translations';
import { BadullaStoreMap } from './BadullaStoreMap';

interface ContactSectionProps {
  t: TranslationPack;
  prefilledSubject: string;
}

export function ContactSection({ t, prefilledSubject }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(prefilledSubject);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (prefilledSubject) {
      setSubject(prefilledSubject);
    }
  }, [prefilledSubject]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const cleanName = name.trim().slice(0, 120);
    const cleanPhone = phone.trim().slice(0, 32);
    const cleanEmail = email.trim().slice(0, 160);
    const cleanSubject = (subject.trim() || 'General Enquiry').slice(0, 180);
    const cleanMessage = message.trim().slice(0, 2000);

    if (cleanName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (cleanPhone.length < 7) {
      setFormError('Please enter a valid contact or WhatsApp number.');
      return;
    }
    if (!cleanEmail.includes('@') || cleanEmail.length < 5) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (cleanMessage.length < 4) {
      setFormError('Please enter a brief message about your requirement.');
      return;
    }

    setSubmitting(true);
    try {
      const path = 'enquiries';
      try {
        await addDoc(collection(db, path), {
          name: cleanName,
          phone: cleanPhone,
          email: cleanEmail,
          subject: cleanSubject,
          message: cleanMessage,
          status: 'new',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, path);
      }

      setSubmitted(true);
      setName('');
      setPhone('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setFormError(
        'Could not send your enquiry right now. Please reach us directly via WhatsApp or phone.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-wide text-red-600 uppercase">
            Badulla Showroom &amp; Direct Support
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#091734] [text-wrap:balance]">
            {t.contact.heading}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {t.contact.subheading}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Direct Channels + Embedded Google Map */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-red-600 mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-display text-sm font-bold text-[#091734]">
                    Business Address
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-700">{BUSINESS_INFO.address}</p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=30,+Post+Office+Road,+Badulla,+Sri+Lanka"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#091734] hover:text-red-600 hover:underline"
                  >
                    <span>Directions on Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-red-600 mt-1 shrink-0" />
                  <div>
                    <h3 className="text-xs font-semibold text-[#091734]">
                      Telephone Hotlines
                    </h3>
                    <div className="mt-1 flex flex-col gap-1.5 font-mono tabular-nums text-sm">
                      <a
                        href={BUSINESS_INFO.primaryPhoneTel}
                        className="text-slate-800 hover:text-red-600 font-semibold"
                      >
                        {BUSINESS_INFO.primaryPhoneDisplay}
                      </a>
                      <a
                        href={BUSINESS_INFO.secondaryPhoneTel}
                        className="text-slate-800 hover:text-red-600 font-semibold"
                      >
                        {BUSINESS_INFO.secondaryPhoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="w-4 h-4 text-emerald-600 mt-1 shrink-0" />
                  <div>
                    <h3 className="text-xs font-semibold text-[#091734]">
                      WhatsApp Desk
                    </h3>
                    <a
                      href={buildWhatsAppUrl(
                        'Hello Eagle Eye CCTV Network, I would like to speak with your sales & repair team.'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block font-mono tabular-nums text-sm font-bold text-emerald-700 hover:underline"
                    >
                      {BUSINESS_INFO.whatsappDisplay}
                    </a>
                    <p className="text-xs text-slate-500 mt-0.5">Fast quotes, photos &amp; repair estimates</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#091734] mt-1 shrink-0" />
                  <div className="min-w-0">
                    <h3 className="text-xs font-semibold text-[#091734]">Email</h3>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="mt-1 block text-xs sm:text-sm text-slate-700 hover:text-red-600 break-all"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#091734] mt-1 shrink-0" />
                  <div>
                    <h3 className="text-xs font-semibold text-[#091734]">Showroom Hours</h3>
                    <p className="mt-1 text-xs text-slate-600">{BUSINESS_INFO.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Google Map */}
            <BadullaStoreMap />
          </div>

          {/* Right Column: Validated Contact & Enquiry Form */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-[#091734]">
              {t.contact.formTitle}
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Leave your details below and our Badulla sales, CCTV installation, and mobile repair specialists will respond promptly.
            </p>

            {submitted ? (
              <div className="mt-6 bg-emerald-50 border border-emerald-200 rounded-xl p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="font-display text-base font-bold text-emerald-950">
                      {t.contact.successTitle}
                    </h4>
                    <p className="mt-1 text-sm text-emerald-800">
                      {t.contact.successBody}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-4 px-4 py-2.5 min-h-[44px] text-xs font-semibold text-emerald-950 bg-white border border-emerald-300 rounded-lg hover:bg-emerald-100 transition-colors"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                {formError && (
                  <div
                    role="alert"
                    className="p-3.5 text-xs font-medium text-red-800 bg-red-50 border border-red-200 rounded-lg"
                  >
                    {formError}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#091734] mb-1.5"
                  >
                    {t.contact.nameLabel} *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={120}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Nimal Perera"
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#091734] focus:bg-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[#091734] mb-1.5"
                    >
                      {t.contact.phoneLabel} *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      maxLength={32}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g., 076 125 4000"
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-mono focus:outline-none focus:ring-2 focus:ring-[#091734] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#091734] mb-1.5"
                    >
                      {t.contact.emailLabel} *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={160}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#091734] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-[#091734] mb-1.5"
                  >
                    {t.contact.subjectLabel}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    maxLength={180}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g., Hikvision CCTV Kit, Mobile Phone Repair, or GEM Loupe"
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#091734] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#091734] mb-1.5"
                  >
                    {t.contact.messageLabel} *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    maxLength={2000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your CCTV requirements, phone repair issue, or products needed..."
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#091734] focus:bg-white resize-y"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#091734] rounded-lg hover:bg-blue-900 disabled:opacity-60 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Sending...' : t.contact.submitBtn}</span>
                  </button>

                  <a
                    href={buildWhatsAppUrl(
                      `Hello Eagle Eye CCTV Network!\nName: ${name || '-'}\nPhone: ${phone || '-'}\nSubject: ${subject || 'General Enquiry'}\nMessage: ${message || 'Please share pricing and availability.'}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp {BUSINESS_INFO.whatsappDisplay}</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
