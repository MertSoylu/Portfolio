import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { HiArrowRight, HiCheckCircle, HiDownload, HiMail, HiXCircle } from 'react-icons/hi';
import { FiGithub, FiLinkedin, FiMapPin } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';
import { CV_LABEL, CV_PATH, PERSONAL_INFO } from '../utils/constants';
import { pick } from '../data/projects';
import SectionHeader from './home/SectionHeader';
import Reveal from './ui/Reveal';

// EmailJS, site verisi engellenmiş tarayıcıda daha yüklenirken hata verir. Statik import edilirse
// bütün siteyi açılmaz hale getirir; böyle yalnızca form gönderilemez ve hata mesajı görünür.
const loadEmailjs = () => import('@emailjs/browser');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_NAME_LENGTH = 2;
const MIN_SUBJECT_LENGTH = 3;
const MIN_MESSAGE_LENGTH = 10;
const FIELDS = ['from_name', 'from_email', 'subject', 'message'];

// Hata metni { tr, en } olarak saklanır; dil değişince ekrandaki hata da çevrilir.
const validateField = (name, value) => {
  const trimmed = (value ?? '').trim();
  switch (name) {
    case 'from_name':
      if (!trimmed) return { tr: 'Lütfen adını yaz.', en: 'Name is required.' };
      if (trimmed.length < MIN_NAME_LENGTH)
        return { tr: 'En az 2 karakter olmalı.', en: 'Must be at least 2 characters.' };
      return null;
    case 'from_email':
      if (!trimmed) return { tr: 'E-posta adresini yazmalısın.', en: 'Email is required.' };
      if (!EMAIL_REGEX.test(trimmed))
        return { tr: 'Geçerli bir e-posta adresi yazmalısın.', en: 'Enter a valid email.' };
      return null;
    case 'subject':
      if (!trimmed) return { tr: 'Lütfen bir konu belirt.', en: 'Subject is required.' };
      if (trimmed.length < MIN_SUBJECT_LENGTH)
        return { tr: 'En az 3 karakter olmalı.', en: 'Must be at least 3 characters.' };
      return null;
    case 'message':
      if (!trimmed) return { tr: 'Mesajını yazmayı unuttun :)', en: 'Message is required.' };
      if (trimmed.length < MIN_MESSAGE_LENGTH)
        return { tr: 'En az 10 karakter olmalı.', en: 'Must be at least 10 characters.' };
      return null;
    default:
      return null;
  }
};

const ContactForm = ({ isTurkish }) => {
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle');
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    // Gönder'e basıldığında beklenmesin diye önden indirilir; hata olursa gönderimde ele alınır.
    loadEmailjs().catch(() => {});
  }, []);

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    if (!touched[name]) return;
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const validateAll = () => {
    if (!formRef.current) return false;
    const data = new FormData(formRef.current);
    const nextErrors = Object.fromEntries(
      FIELDS.map((field) => [field, validateField(field, data.get(field))]),
    );
    setErrors(nextErrors);
    setTouched(Object.fromEntries(FIELDS.map((field) => [field, true])));
    const firstInvalid = FIELDS.find((field) => nextErrors[field]);
    if (firstInvalid) formRef.current.elements.namedItem(firstInvalid).focus();
    return !firstInvalid;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const honeypot = formRef.current?.elements?.namedItem('website')?.value;
    if (honeypot) {
      setStatus('success');
      formRef.current?.reset();
      setErrors({});
      setTouched({});
      return;
    }
    if (!validateAll()) {
      setStatus('idle');
      return;
    }
    setStatus('sending');
    try {
      const { default: emailjs } = await loadEmailjs();
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY },
      );
      setStatus('success');
      toast.success(isTurkish ? 'Mesajın ulaştı!' : 'Message sent!');
      formRef.current?.reset();
      setErrors({});
      setTouched({});
    } catch {
      setStatus('error');
      toast.error(isTurkish ? 'Mesaj gönderilemedi, e-posta ile ulaşabilirsin.' : 'Could not send message.');
    }
  };

  const baseInput =
    'w-full rounded-xl border bg-canvas px-4 py-3 text-sm text-fg placeholder-muted outline-none transition-colors';
  const hasError = (field) => Boolean(touched[field] && errors[field]);
  const inputClass = (field) =>
    `${baseInput} ${hasError(field) ? 'border-red-400 focus:border-red-500' : 'border-line/12 focus:border-accent'}`;
  const errorProps = (field) => ({
    'aria-invalid': hasError(field),
    'aria-describedby': hasError(field) ? `${field}-error` : undefined,
  });
  const labelClass = 'mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-muted';
  const renderError = (field) =>
    hasError(field) ? (
      <p id={`${field}-error`} className="mt-1 text-xs font-medium text-red-500" role="alert">
        {pick(errors[field], isTurkish)}
      </p>
    ) : null;

  return (
    <Reveal delay={0.05}>
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate // Tarayıcının kendi uyarısı yerine sitenin dilindeki hata metinleri gösterilir.
        className="card message-form space-y-3 sm:space-y-4 p-5 sm:p-6 lg:p-8"
      >
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden border-0 p-0 opacity-0"
        />
        <div>
          <h3 className="text-h3 text-fg">{isTurkish ? 'Mesaj gönder' : 'Send a message'}</h3>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="from_name" className={labelClass}>
              {isTurkish ? 'Ad' : 'Name'}
            </label>
            <input
              id="from_name"
              type="text"
              name="from_name"
              required
              placeholder={isTurkish ? 'Adın Soyadın' : 'Your name'}
              className={inputClass('from_name')}
              onBlur={handleBlur}
              onChange={handleChange}
              {...errorProps('from_name')}
            />
            {renderError('from_name')}
          </div>
          <div>
            <label htmlFor="from_email" className={labelClass}>
              {isTurkish ? 'E-posta' : 'Email'}
            </label>
            <input
              id="from_email"
              type="email"
              name="from_email"
              required
              placeholder="email@example.com"
              className={inputClass('from_email')}
              onBlur={handleBlur}
              onChange={handleChange}
              {...errorProps('from_email')}
            />
            {renderError('from_email')}
          </div>
        </div>

        <div>
          <label htmlFor="subject" className={labelClass}>
            {isTurkish ? 'Konu' : 'Subject'}
          </label>
          <input
            id="subject"
            type="text"
            name="subject"
            required
            placeholder={isTurkish ? 'Ne hakkında konuşmak istersin?' : 'What would you like to talk about?'}
            className={inputClass('subject')}
            onBlur={handleBlur}
            onChange={handleChange}
            {...errorProps('subject')}
          />
          {renderError('subject')}
        </div>

        <div>
          <label htmlFor="message" className={labelClass}>
            {isTurkish ? 'Mesaj' : 'Message'}
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder={isTurkish ? 'Mesajını yaz...' : 'Write your message...'}
            className={`${inputClass('message')} resize-y min-h-32`}
            onBlur={handleBlur}
            onChange={handleChange}
            {...errorProps('message')}
          />
          {renderError('message')}
        </div>

        {status === 'success' && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-700 dark:text-emerald-300">
            <HiCheckCircle className="h-5 w-5" />
            {isTurkish
              ? 'Mesajın ulaştı! En kısa sürede sana döneceğim.'
              : 'Message received! I will get back to you soon.'}
          </div>
        )}
        {status === 'error' && (
          <div className="flex items-center gap-2 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-600 dark:text-red-300">
            <HiXCircle className="h-5 w-5" />
            {isTurkish
              ? 'Ufak bir aksilik oldu. Dilersen doğrudan e-posta atabilirsin.'
              : 'Something went wrong. Feel free to email me directly.'}
          </div>
        )}

        <button
          type="submit"
          disabled={status === 'sending'}
          className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === 'sending' ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              {isTurkish ? 'Gönderiliyor...' : 'Sending...'}
            </>
          ) : (
            <>
              <HiMail className="h-5 w-5" />
              {isTurkish ? 'Gönder' : 'Send message'}
              <HiArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>
    </Reveal>
  );
};

const ChannelRow = ({ item }) => {
  const body = (
    <div className="flex items-center gap-4 py-4">
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
        {item.icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-muted">{item.label}</p>
        <p className="break-all text-sm font-semibold text-fg">{item.value}</p>
      </div>
      {item.href && (
        <HiArrowRight className="h-4 w-4 shrink-0 -translate-x-1 text-muted transition-all duration-300 group-hover:translate-x-0 group-hover:text-accent group-hover:opacity-100" />
      )}
    </div>
  );

  const wrapperClass = 'group block rounded-xl px-3 transition-colors hover:bg-surface2';

  if (!item.href) return <div className={wrapperClass}>{body}</div>;

  return (
    <a
      href={item.href}
      target={item.href.startsWith('http') ? '_blank' : undefined}
      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
      download={item.download}
      className={wrapperClass}
    >
      {body}
    </a>
  );
};

const Contact = () => {
  const { isTurkish } = useLanguage();

  const contactInfo = [
    {
      icon: <HiMail className="h-5 w-5" />,
      label: isTurkish ? 'E-posta' : 'Email',
      value: PERSONAL_INFO.email,
      href: `mailto:${PERSONAL_INFO.email}`,
    },
    {
      icon: <FiLinkedin className="h-5 w-5" />,
      label: 'LinkedIn',
      value: 'mertsoylu',
      href: 'https://www.linkedin.com/in/mertsoylu/',
    },
    {
      icon: <FiGithub className="h-5 w-5" />,
      label: 'GitHub',
      value: 'MertSoylu',
      href: 'https://github.com/MertSoylu',
    },
    {
      icon: <FiMapPin className="h-5 w-5" />,
      label: isTurkish ? 'Konum' : 'Location',
      value: isTurkish ? 'İzmir, Türkiye' : PERSONAL_INFO.location,
      href: null,
    },
    {
      icon: <HiDownload className="h-5 w-5" />,
      label: 'CV',
      value: isTurkish ? CV_LABEL.tr : CV_LABEL.en,
      href: CV_PATH,
      download: true,
    },
  ];

  return (
    <section id="contact" className="home-section container-wide">
      <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-x-16 lg:gap-y-0">
        <div className="lg:col-start-1">
          <SectionHeader
            className="!mb-0"
            kicker={isTurkish ? '~/iletişim' : '~/contact'}
            title={isTurkish ? 'Stajyer arıyorsanız yazın' : 'Hiring an intern? Let’s talk'}
            lead={
              isTurkish
                ? '1 aylık zorunlu stajım için bir ekip arıyorum. Formdan ya da e-postayla yazabilirsiniz.'
                : 'I am looking for a team for my 1-month compulsory internship. Write through the form or by email.'
            }
          />
        </div>
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <ContactForm isTurkish={isTurkish} />
        </div>
        <div className="-mx-3 lg:col-start-1 lg:row-start-2">
          {contactInfo.map((item) => (
            <ChannelRow key={item.label} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
