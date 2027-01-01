import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { Calendar, Check, CheckCircle2, Clock, User, X } from 'lucide-react';
import {
  BLOG_POSTS,
  PRICING_PLANS,
  SALON_SERVICES,
  type BlogPost,
  type SalonService,
  type TeamMember,
} from '../data/salonData';

interface ModalShellProps {
  onClose: () => void;
  title: string;
  children: ReactNode;
  maxWidth?: string;
}

function ModalShell({
  onClose,
  title,
  children,
  maxWidth = 'max-w-lg',
}: ModalShellProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#1D2129]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={`relative w-full ${maxWidth} max-h-[90vh] overflow-y-auto bg-[#FBF8F6] rounded-[24px] shadow-[0_28px_70px_rgba(29,33,41,0.28)] border border-[#EDE3DC] p-5 sm:p-7`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-full border border-[#E5D8D1] flex items-center justify-center text-[#5C626E] hover:text-[#1D2129] hover:border-[#F26C63] transition-colors cursor-pointer bg-white"
        >
          <X className="w-4 h-4" />
        </button>
        {children}
      </div>
    </div>
  );
}

interface BookingModalProps {
  initialSelection?: string;
  onClose: () => void;
}

export function BookingModal({ initialSelection, onClose }: BookingModalProps) {
  const options = [
    ...SALON_SERVICES.map((s) => `${s.title} (${s.price})`),
    ...PRICING_PLANS.map((p) => `${p.name} ($${p.price})`),
    'Full Salon Consultation',
  ];

  const defaultChoice =
    options.find((opt) =>
      initialSelection
        ? opt.toLowerCase().includes(initialSelection.toLowerCase())
        : false
    ) ??
    initialSelection ??
    options[0];

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [selected, setSelected] = useState(defaultChoice);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !date) {
      setError('Please complete your name, phone number, and preferred date.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <ModalShell onClose={onClose} title="Book Your Seat">
      {submitted ? (
        <div className="py-6 text-center">
          <div className="w-16 h-16 rounded-full bg-[#E8F6EC] text-[#1FA34A] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h3 className="mt-5 font-editorial text-[34px] text-[#1D2129] leading-tight">
            Seat Reserved
          </h3>
          <p className="mt-3 text-[14.5px] text-[#5C626E] leading-relaxed max-w-sm mx-auto">
            Thank you, <strong className="text-[#1D2129]">{name}</strong>. Your request for{' '}
            <strong className="text-[#1D2129]">{selected}</strong> on{' '}
            <span className="tabular-nums font-medium">{date}</span> has been noted. Our studio coordinator will reach out at{' '}
            <span className="tabular-nums font-medium">{phone}</span> shortly.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-7 px-8 py-3 rounded-full bg-[#F26C63] hover:bg-[#E05950] text-white text-[14px] font-medium transition-colors cursor-pointer"
          >
            Back to Shree Salon
          </button>
        </div>
      ) : (
        <div>
          <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#F26C63]">
            Appointment Request
          </span>
          <h3 className="mt-1 font-editorial text-[34px] sm:text-[38px] leading-tight text-[#1D2129] pr-8">
            Book Your Seat
          </h3>
          <p className="mt-1.5 text-[14px] text-[#5C626E]">
            Reserve a calm session with our Delhi studio stylists.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="booking-name"
                className="block text-[12.5px] font-semibold text-[#2A2E39] mb-1.5"
              >
                Full Name
              </label>
              <input
                id="booking-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ananya Verma"
                className="w-full px-4 py-3 rounded-2xl bg-white border border-[#E5D8D1] text-[14px] text-[#1D2129] focus:outline-none focus:border-[#F26C63]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-[12.5px] font-semibold text-[#2A2E39] mb-1.5"
                >
                  Phone Number
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-3 rounded-2xl bg-white border border-[#E5D8D1] text-[14px] text-[#1D2129] focus:outline-none focus:border-[#F26C63]"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-[12.5px] font-semibold text-[#2A2E39] mb-1.5"
                >
                  Preferred Date
                </label>
                <input
                  id="booking-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-white border border-[#E5D8D1] text-[14px] text-[#1D2129] focus:outline-none focus:border-[#F26C63] tabular-nums"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-service"
                className="block text-[12.5px] font-semibold text-[#2A2E39] mb-1.5"
              >
                Service or Package
              </label>
              <select
                id="booking-service"
                value={selected}
                onChange={(e) => setSelected(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-white border border-[#E5D8D1] text-[14px] text-[#1D2129] focus:outline-none focus:border-[#F26C63]"
              >
                {!options.includes(selected) && (
                  <option value={selected}>{selected}</option>
                )}
                {options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {error && (
              <p className="text-[13px] font-medium text-[#B32D26]" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-[#F26C63] hover:bg-[#E05950] text-white text-[14.5px] font-medium transition-colors cursor-pointer mt-2"
            >
              Confirm Appointment
            </button>
          </form>
        </div>
      )}
    </ModalShell>
  );
}

interface ServiceDetailModalProps {
  service: SalonService;
  onClose: () => void;
  onBookService: (serviceTitle: string) => void;
}

export function ServiceDetailModal({
  service,
  onClose,
  onBookService,
}: ServiceDetailModalProps) {
  return (
    <ModalShell onClose={onClose} title={service.title} maxWidth="max-w-xl">
      <div className="flex flex-col sm:flex-row gap-6 items-start">
        <div
          className="w-36 aspect-[3/3.6] rounded-[999px] overflow-hidden shrink-0 shadow-md mx-auto sm:mx-0"
          style={{ backgroundColor: service.bgTone }}
        >
          <img
            src={service.image}
            alt={service.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top"
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-3 text-[12.5px] text-[#6A707D] tabular-nums">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#F26C63]" />
              {service.duration}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#1D2129]">
              Starting {service.price}
            </span>
          </div>

          <h3 className="mt-2 font-editorial text-[34px] leading-tight text-[#1D2129] pr-6">
            {service.title}
          </h3>

          <p className="mt-3 text-[14px] leading-[1.75] text-[#5C626E]">
            {service.fullDesc}
          </p>

          <ul className="mt-5 space-y-2">
            {service.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-[13.5px] text-[#2F3541]"
              >
                <Check className="w-4 h-4 text-[#F26C63] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => onBookService(service.title)}
            className="mt-7 px-7 py-3 rounded-full bg-[#F26C63] hover:bg-[#E05950] text-white text-[14px] font-medium transition-colors cursor-pointer"
          >
            Book This Service
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

interface TeamModalProps {
  member: TeamMember;
  onClose: () => void;
  onBookWithStylist: (label: string) => void;
}

export function TeamModal({
  member,
  onClose,
  onBookWithStylist,
}: TeamModalProps) {
  return (
    <ModalShell onClose={onClose} title={member.name}>
      <div className="text-center flex flex-col items-center">
        <div className="w-32 h-32 rounded-full overflow-hidden shadow-lg border-4 border-white bg-white">
          <img
            src={member.image}
            alt={member.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top"
          />
        </div>
        <h3 className="mt-4 font-editorial text-[34px] leading-tight text-[#1D2129]">
          {member.name}
        </h3>
        <p className="mt-1 text-[13px] font-medium text-[#F26C63]">
          {member.role} · {member.experience}
        </p>
        <p className="mt-4 text-[14.5px] leading-[1.75] text-[#5C626E] max-w-md">
          {member.bio}
        </p>
        <button
          type="button"
          onClick={() => onBookWithStylist(`Session with ${member.name}`)}
          className="mt-7 px-8 py-3 rounded-full bg-[#F26C63] hover:bg-[#E05950] text-white text-[14px] font-medium transition-colors cursor-pointer"
        >
          Request Appointment
        </button>
      </div>
    </ModalShell>
  );
}

interface BlogModalProps {
  post: BlogPost;
  onClose: () => void;
}

export function BlogModal({ post, onClose }: BlogModalProps) {
  return (
    <ModalShell onClose={onClose} title={post.title} maxWidth="max-w-2xl">
      <div className="w-full h-56 sm:h-72 rounded-3xl overflow-hidden bg-[#E7DED8]">
        <img
          src={post.image}
          alt={post.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-4 text-[12.5px] text-[#5C626E]">
        <span className="inline-flex items-center gap-1.5 tabular-nums">
          <Calendar className="w-3.5 h-3.5 text-[#E5B85A]" />
          {post.date}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <User className="w-3.5 h-3.5 text-[#E5B85A]" />
          {post.author}
        </span>
        <span aria-hidden="true">·</span>
        <span>{post.readTime}</span>
      </div>

      <h3 className="mt-3 font-editorial text-[32px] sm:text-[36px] leading-[1.2] text-[#1D2129]">
        {post.title}
      </h3>

      <div className="mt-5 space-y-4 text-[15px] leading-[1.8] text-[#4C525E]">
        {post.content.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>
    </ModalShell>
  );
}

interface AllBlogsModalProps {
  onClose: () => void;
  onSelectPost: (post: BlogPost) => void;
}

export function AllBlogsModal({ onClose, onSelectPost }: AllBlogsModalProps) {
  return (
    <ModalShell onClose={onClose} title="All Salon Articles" maxWidth="max-w-2xl">
      <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#F26C63]">
        Beauty Journal
      </span>
      <h3 className="mt-1 font-editorial text-[34px] leading-tight text-[#1D2129] pr-8">
        Latest News &amp; Blogs
      </h3>

      <div className="mt-6 divide-y divide-[#E7DBD5]">
        {BLOG_POSTS.map((post) => (
          <button
            key={post.id}
            type="button"
            onClick={() => onSelectPost(post)}
            className="w-full py-4 flex items-center gap-4 text-left group cursor-pointer"
          >
            <img
              src={post.image}
              alt={post.title}
              referrerPolicy="no-referrer"
              className="w-20 h-20 rounded-full object-cover shrink-0 bg-[#E7DED8]"
            />
            <div className="min-w-0 flex-1">
              <p className="text-[12px] text-[#6A707D] tabular-nums">
                {post.date} · {post.author}
              </p>
              <h4 className="mt-1 text-[16px] font-semibold text-[#1D2129] group-hover:text-[#F26C63] transition-colors">
                {post.title}
              </h4>
            </div>
          </button>
        ))}
      </div>
    </ModalShell>
  );
}
