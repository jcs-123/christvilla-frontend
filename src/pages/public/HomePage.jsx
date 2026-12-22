import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  Leaf,
  Heart,
  List,
  Calendar,
  BookOpen,
  ArrowRight,
  ChevronDown,
} from 'lucide-react';
import api, { getUploadUrl } from '../../api/axios';
import ScrollReveal from '../../components/common/ScrollReveal';

function SteamingBowlIcon({ filled = false, className = 'w-11 h-11' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M17 17C15.5 14.5 18.5 12 17 9.5"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M24 16C22.5 13.5 25.5 11 24 8.5"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M31 17C29.5 14.5 32.5 12 31 9.5"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M9 24H39C39 32.5 32.5 37.5 24 37.5C15.5 37.5 9 32.5 9 24Z"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M18 37.5V40.5H30V37.5"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HomePage() {
  const [data, setData] = useState({
    newsEvents: [],
    thumbnails: [],
    bibleWords: [],
  });
  const [loading, setLoading] = useState(true);
  const [dateFocused, setDateFocused] = useState(false);
  const [foodForm, setFoodForm] = useState({
    name: '',
    no: '',
    date: '',
    food: '',
  });
  const [submittingFood, setSubmittingFood] = useState(false);

  useEffect(() => {
    api
      .get('/public/home')
      .then((res) =>
        setData({
          newsEvents: res.data?.newsEvents || [],
          thumbnails: res.data?.thumbnails || [],
          bibleWords: res.data?.bibleWords || [],
        })
      )
      .catch(() => toast.error('Failed to load homepage content'))
      .finally(() => setLoading(false));
  }, []);

  const handleFoodSubmit = async (e) => {
    e.preventDefault();
    if (!foodForm.name || !foodForm.no || !foodForm.date || !foodForm.food) {
      toast.error('Please fill in all food donation fields.');
      return;
    }
    setSubmittingFood(true);
    try {
      const res = await api.post('/public/food-donation', foodForm);
      toast.success(res.data.message || 'Food donation request submitted!');
      setFoodForm({ name: '', no: '', date: '', food: '' });
      setDateFocused(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Submission failed');
    } finally {
      setSubmittingFood(false);
    }
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const formatBibleDate = (dateStr) => {
    if (!dateStr) return { day: '--', month: '' };
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) return { day: '--', month: '' };
    return {
      day: String(d.getDate()).padStart(2, '0'),
      month: d.toLocaleString('en-US', { month: 'short' }),
    };
  };

  return (
    <div className="bg-white">
      {/* ================================================================= */}
      {/* MOBILE HERO + CURVED WAVE + FORM (< 768px) — Creative Mobile View */}
      {/* ================================================================= */}
      <div className="md:hidden bg-white">
        {/* Mobile Bright Hero Text */}
        <section className="px-5 pt-5 pb-1 relative z-20">
          <p className="text-primary text-[11px] font-bold uppercase tracking-[0.14em] animate-hero-fade-up">
            ARCHDIOCESE OF THRISSUR &bull; EST. 1947
          </p>
          <h1 className="text-[36px] font-bold text-charcoal leading-[1.05] tracking-tight mt-2 animate-hero-fade-up animate-hero-delay-1">
            Christ Villa
            <br />
            Poor Home
          </h1>
          <p className="border-l-[3px] border-primary pl-3.5 mt-3.5 text-[13.5px] text-gray-600 leading-relaxed max-w-sm animate-hero-fade-up animate-hero-delay-2">
            &ldquo;Whatever you do to the least of these brethren, you do it for
            me.&rdquo;
            <br />
            (Mt. 25:40)
          </p>
          <button
            type="button"
            onClick={() => scrollToSection('mobile-sponsor-meal')}
            className="mt-4 inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold text-sm px-6 py-2.5 rounded-lg shadow-sm hover:shadow transition-all duration-200 animate-hero-fade-up animate-hero-delay-3"
          >
            <span>Sponsor a Meal</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </section>

        {/* Curved Wave-Framed Building Photo with Pastel-Green Ribbons */}
        <section className="relative w-full -mt-5 overflow-hidden animate-hero-fade-up animate-hero-delay-2">
          <svg width="0" height="0" className="absolute" aria-hidden="true">
            <defs>
              <clipPath id="mobile-wave-clip" clipPathUnits="objectBoundingBox">
                <path d="M 0 0.35 C 0.28 0.42, 0.56 0.22, 1 0.08 L 1 0.68 C 0.62 0.85, 0.28 0.94, 0 0.92 Z" />
              </clipPath>
            </defs>
          </svg>

          <div className="relative w-full aspect-[4/3]">
            {/* Top-left, top-right & bottom-right pastel green curved accent ribbons */}
            <svg
              viewBox="0 0 400 300"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 w-full h-full z-0"
              aria-hidden="true"
            >
              {/* Top-left soft green wave ribbon */}
              <path
                d="M 0 58 C 72 95, 130 112, 200 96 L 200 116 C 122 130, 60 118, 0 105 Z"
                fill="#E3F2D3"
              />
              {/* Top-right soft green wave ribbon */}
              <path
                d="M 248 64 C 304 42, 355 18, 400 4 L 400 26 C 355 38, 304 60, 248 78 Z"
                fill="#DDF0C8"
              />
              {/* Bottom-right green wave ribbon */}
              <path
                d="M 55 282 C 175 276, 280 246, 400 202 L 400 226 C 282 260, 175 284, 55 285 Z"
                fill="#B8E086"
              />
              <path
                d="M 90 282 C 195 272, 300 244, 400 212"
                stroke="#8EC84B"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative z-10 w-full h-full [clip-path:url(#mobile-wave-clip)] bg-gray-100">
              <img
                src="/img/hero-home.jpg"
                alt="Christ Villa Poor Home"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </section>

        {/* Mobile Sponsor a Meal / Food Donation Form */}
        <section
          id="mobile-sponsor-meal"
          className="px-5 pt-2 pb-6 scroll-mt-24"
        >
          <ScrollReveal animation="fade-up" duration={600}>
            <form onSubmit={handleFoodSubmit}>
              <div className="flex items-center gap-3.5 pb-4">
                <div className="text-primary shrink-0">
                  <SteamingBowlIcon filled className="w-10 h-10" />
                </div>
                <div
                  className="w-px h-9 bg-gray-200 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="text-[15px] font-bold text-charcoal leading-tight">
                    Sponsor a Meal / Food Donation
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Select a date &amp; meal to serve our inmates
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Your Name"
                  aria-label="Your Name"
                  value={foodForm.name}
                  onChange={(e) =>
                    setFoodForm({ ...foodForm, name: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 border border-[#9CCB65]/75 rounded-lg bg-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm text-charcoal placeholder:text-gray-500 transition"
                  required
                />
                <input
                  type="tel"
                  placeholder="Contact No"
                  aria-label="Contact Number"
                  value={foodForm.no}
                  onChange={(e) =>
                    setFoodForm({ ...foodForm, no: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 border border-[#9CCB65]/75 rounded-lg bg-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm text-charcoal placeholder:text-gray-500 transition"
                  required
                />
                <div className="relative">
                  <input
                    type={dateFocused || foodForm.date ? 'date' : 'text'}
                    placeholder="dd-mm-yyyy"
                    aria-label="Sponsorship Date"
                    value={foodForm.date}
                    onFocus={() => setDateFocused(true)}
                    onBlur={() => setDateFocused(false)}
                    onChange={(e) =>
                      setFoodForm({ ...foodForm, date: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 border border-[#9CCB65]/75 rounded-lg bg-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm text-charcoal placeholder:text-gray-600 transition"
                    required
                  />
                  {!dateFocused && !foodForm.date && (
                    <Calendar className="w-4 h-4 text-gray-600 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  )}
                </div>
                <div className="relative">
                  <select
                    aria-label="Select Food"
                    value={foodForm.food}
                    onChange={(e) =>
                      setFoodForm({ ...foodForm, food: e.target.value })
                    }
                    className="w-full appearance-none px-3.5 py-2.5 pr-10 border border-[#9CCB65]/75 rounded-lg bg-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm text-charcoal transition"
                    required
                  >
                    <option value="" disabled>
                      Select Food
                    </option>
                    <option value="BreakFast">Breakfast</option>
                    <option value="Lunch">Lunch</option>
                    <option value="Tiffin">Tiffin</option>
                    <option value="fullDay">Full Day</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-gray-600 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
                <button
                  type="submit"
                  disabled={submittingFood}
                  className="w-full bg-primary hover:bg-primary-dark text-white font-semibold text-sm py-3 rounded-lg shadow-sm hover:shadow transition-all duration-200 disabled:opacity-60"
                >
                  {submittingFood ? 'Submitting...' : 'Submit'}
                </button>
              </div>
            </form>
          </ScrollReveal>
        </section>
      </div>

      {/* ================================================================= */}
      {/* TABLET & DESKTOP SPLIT HERO + SPONSOR BAR (>= 768px)              */}
      {/* ================================================================= */}
      <div className="hidden md:block">
        <section className="max-w-7xl mx-auto px-6 lg:px-8 pt-8 pb-8">
          <div className="grid grid-cols-12 gap-6 items-center">
            <div className="col-span-5 text-left">
              <p className="text-primary text-xs lg:text-[13px] font-bold uppercase tracking-[0.22em] animate-hero-fade-up">
                ARCHDIOCESE OF THRISSUR &bull; EST. 1947
              </p>
              <h1 className="text-4xl lg:text-5xl xl:text-[56px] font-bold text-charcoal leading-[1.08] tracking-tight mt-3.5 animate-hero-fade-up animate-hero-delay-1">
                Christ Villa
                <br />
                Poor Home
              </h1>
              <p className="text-gray-600 mt-4 max-w-md text-sm lg:text-base leading-relaxed animate-hero-fade-up animate-hero-delay-2">
                &ldquo;Whatever you do to the least of these brethren, you do it for
                me.&rdquo; (Mt. 25:40)
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-6 animate-hero-fade-up animate-hero-delay-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('sponsor-meal')}
                  className="bg-primary hover:bg-primary-dark text-white font-semibold text-sm px-7 py-3.5 rounded-lg shadow-sm hover:shadow-md transition-all duration-200"
                >
                  Sponsor a Meal
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('our-mission')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-charcoal hover:text-primary transition-colors group"
                >
                  <span>Our Mission</span>
                  <ArrowRight className="w-4 h-4 text-primary transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            <div className="col-span-7 relative animate-hero-fade-up animate-hero-delay-2">
              <svg width="0" height="0" className="absolute" aria-hidden="true">
                <defs>
                  <clipPath id="hero-arch-clip" clipPathUnits="objectBoundingBox">
                    <path d="M 0.275 0 L 0.965 0 Q 1 0 1 0.058 L 1 0.80 Q 1 1 0.865 1 L 0.0 1 C 0.075 0.76 0.085 0.14 0.275 0 Z" />
                  </clipPath>
                </defs>
              </svg>

              <div className="relative">
                <svg
                  viewBox="0 0 800 500"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="none"
                  className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full overflow-visible z-0"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id="hero-arch-stroke"
                      x1="210"
                      y1="0"
                      x2="45"
                      y2="400"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#7AB730" stopOpacity="0.45" />
                      <stop offset="70%" stopColor="#7AB730" stopOpacity="0.65" />
                      <stop offset="100%" stopColor="#7AB730" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 212 0 C 52 58, 36 290, 26 425"
                    stroke="url(#hero-arch-stroke)"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>

                <div className="relative z-10 aspect-[16/10] w-full overflow-hidden shadow-xl bg-gray-100 rounded-2xl lg:rounded-none lg:[clip-path:url(#hero-arch-clip)]">
                  <img
                    src="/img/hero-home.jpg"
                    alt="Christ Villa Poor Home"
                    className="w-full h-full object-cover object-center hover:scale-[1.03] transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="sponsor-meal"
          className="max-w-7xl mx-auto px-6 lg:px-8 mt-4 scroll-mt-24"
        >
          <ScrollReveal animation="fade-up" duration={650}>
            <form
              onSubmit={handleFoodSubmit}
              className="rounded-2xl bg-[#EFF6E7] border border-green-200/50 p-5 lg:p-6 flex flex-col xl:flex-row items-stretch xl:items-center gap-5 shadow-sm"
            >
              <div className="flex items-center gap-4 shrink-0 px-1">
                <div className="text-primary shrink-0">
                  <SteamingBowlIcon className="w-11 h-11" />
                </div>
                <div className="w-px h-10 bg-primary/25" aria-hidden="true" />
                <h2 className="text-[17px] font-bold text-charcoal leading-snug">
                  Sponsor a Meal /
                  <br /> Food Donation
                </h2>
              </div>

              <div className="flex-1 bg-white rounded-xl p-3 shadow-sm border border-green-100/80">
                <div className="grid grid-cols-12 gap-3 items-center">
                  <div className="col-span-3">
                    <input
                      type="text"
                      placeholder="Your Name"
                      aria-label="Your Name"
                      value={foodForm.name}
                      onChange={(e) =>
                        setFoodForm({ ...foodForm, name: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 text-sm text-charcoal placeholder:text-gray-400 transition"
                      required
                    />
                  </div>
                  <div className="col-span-2">
                    <input
                      type="tel"
                      placeholder="Contact No"
                      aria-label="Contact Number"
                      value={foodForm.no}
                      onChange={(e) =>
                        setFoodForm({ ...foodForm, no: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 text-sm text-charcoal placeholder:text-gray-400 transition"
                      required
                    />
                  </div>
                  <div className="col-span-3 relative">
                    <input
                      type={dateFocused || foodForm.date ? 'date' : 'text'}
                      placeholder="Select Date"
                      aria-label="Select Date"
                      value={foodForm.date}
                      onFocus={() => setDateFocused(true)}
                      onBlur={() => setDateFocused(false)}
                      onChange={(e) =>
                        setFoodForm({ ...foodForm, date: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 text-sm text-charcoal placeholder:text-gray-500 transition"
                      required
                    />
                    {!dateFocused && !foodForm.date && (
                      <Calendar className="w-4 h-4 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    )}
                  </div>
                  <div className="col-span-2">
                    <select
                      aria-label="Select Food"
                      value={foodForm.food}
                      onChange={(e) =>
                        setFoodForm({ ...foodForm, food: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 text-sm text-charcoal transition"
                      required
                    >
                      <option value="" disabled>
                        Select Food
                      </option>
                      <option value="BreakFast">Breakfast</option>
                      <option value="Lunch">Lunch</option>
                      <option value="Tiffin">Tiffin</option>
                      <option value="fullDay">Full Day</option>
                    </select>
                  </div>
                  <div className="col-span-2">
                    <button
                      type="submit"
                      disabled={submittingFood}
                      className="w-full bg-primary hover:bg-primary-dark text-white font-semibold text-sm py-2.5 px-5 rounded-lg shadow-sm hover:shadow transition-all duration-200 disabled:opacity-60"
                    >
                      {submittingFood ? 'Submitting...' : 'Submit'}
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </ScrollReveal>
        </section>
      </div>

      {/* ================================================================= */}
      {/* SHARED RESPONSIVE SECTIONS (MOBILE + TABLET + DESKTOP)            */}
      {/* ================================================================= */}

      {/* History / Our History Split Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <ScrollReveal
              animation="fade-right"
              className="lg:col-span-6 aspect-[16/10] sm:aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-lg bg-gray-100"
            >
              <img
                src="/img/IMG_6381.JPG"
                alt="Christ Villa Poor Home Chapel"
                className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
              />
            </ScrollReveal>

            <ScrollReveal
              animation="fade-left"
              delay={100}
              className="lg:col-span-6"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-primary text-xs sm:text-sm font-semibold uppercase tracking-[0.22em]">
                  History
                </span>
                <span className="w-12 h-[2px] bg-primary rounded-full" />
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold text-charcoal mb-4 tracking-tight">
                Our History
              </h3>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6">
                Christ Villa Poor Home began with the generous vision of Lonappan, who
                donated his property for the service of the elderly and the destitute.
                Founded on October 3, 1947 and blessed by Bishop Rev. Dr. George
                Alappatt, it has grown into a home of care, love, and dignity for
                thousands in need, guided by the Archdiocese of Thrissur and the
                Carmelite Religious Congregation (CMC).
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold text-sm px-6 py-3 rounded-lg shadow-sm hover:shadow transition-all duration-200"
              >
                Read more
                <ArrowRight className="w-4 h-4" />
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Photo Gallery Section */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up" className="text-center mb-10 sm:mb-12">
            <h6 className="text-primary text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] mb-2">
              Gallery
            </h6>
            <h2 className="text-2xl sm:text-4xl font-bold text-charcoal tracking-tight">
              PHOTO GALLERY
            </h2>
          </ScrollReveal>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden animate-pulse"
                >
                  <div className="aspect-[16/10] bg-gray-200" />
                  <div className="p-5 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto" />
                    <div className="h-3 bg-gray-200 rounded w-1/3 mx-auto" />
                  </div>
                </div>
              ))}
            </div>
          ) : data.thumbnails.length === 0 ? (
            <div className="bg-gray-50 rounded-2xl p-10 text-center text-gray-500 max-w-lg mx-auto">
              Photo albums will appear here once added.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.thumbnails.map((album, idx) => (
                <ScrollReveal
                  key={album._id}
                  animation="fade-up"
                  delay={(idx % 3) * 90}
                >
                  <Link
                    to={`/photoGallery/${album._id}`}
                    className="group h-full bg-white rounded-2xl shadow-md border border-gray-100 card-animated overflow-hidden flex flex-col"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-gray-100">
                      <img
                        src={getUploadUrl('thumbnail', album.thumbnail_image_file)}
                        alt={album.event_name}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.currentTarget.src = '/img/IMG_6386.JPG';
                        }}
                      />
                    </div>
                    <div className="p-5 text-center flex-1 flex flex-col items-center justify-center">
                      <h5 className="text-charcoal font-bold text-base sm:text-[17px] leading-snug mb-2 group-hover:text-primary transition-colors">
                        {album.event_name}
                      </h5>
                      <span className="text-gray-600 text-xs sm:text-sm font-medium inline-flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-primary shrink-0" />
                        {album.event_date}
                      </span>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Vision and Mission Section */}
      <section
        id="our-mission"
        className="py-6 sm:py-10 px-3 sm:px-6 lg:px-8 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto rounded-3xl bg-[#EFF6E7] px-5 sm:px-10 lg:px-12 py-12 sm:py-14">
          <ScrollReveal animation="fade-up" className="text-center mb-10">
            <h6 className="text-primary text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] mb-2">
              Vision
            </h6>
            <h2 className="text-2xl sm:text-4xl font-bold text-charcoal tracking-tight">
              VISION AND MISSION
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            <ScrollReveal animation="fade-up" delay={0}>
              <div className="group h-full bg-white rounded-2xl shadow-sm card-animated p-6 sm:p-8 border border-green-100/80 flex flex-col justify-between">
                <div className="flex items-start gap-4 pb-6 border-b border-gray-100">
                  <div className="w-11 h-11 rounded-full bg-primary-light text-primary flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                    <Leaf className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-charcoal mb-1.5">
                      VISION
                    </h4>
                    <p className="text-gray-600 text-sm sm:text-[15px] leading-relaxed">
                      Whatever you do to the least of these brethren, you do it for
                      me. (Mt. 25:40)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-6 flex-1">
                  <div className="w-11 h-11 rounded-full bg-primary-light text-primary flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                    <List className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-charcoal mb-2">
                      MISSION
                    </h4>
                    <ul className="text-gray-600 text-sm sm:text-[15px] space-y-1.5 leading-relaxed">
                      <li className="flex items-start gap-2">
                        <span className="text-primary font-bold">&bull;</span>
                        <span>Be a refuge to the destitute</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary font-bold">&bull;</span>
                        <span>Wipe off the tears of the marginalized</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary font-bold">&bull;</span>
                        <span>Be a new sunrise to the derailed and hopeless</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary font-bold">&bull;</span>
                        <span>
                          Strengthen girls and ladies, and give the aged proper love
                          and care
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={120}>
              <div className="group h-full bg-white rounded-2xl shadow-sm card-animated p-6 sm:p-8 border border-green-100/80 font-malayalam flex flex-col justify-between">
                <div className="flex items-start gap-4 pb-6 border-b border-gray-100">
                  <div className="w-11 h-11 rounded-full bg-primary-light text-primary flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                    <Heart className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-charcoal mb-1.5">
                      ദർശനം
                    </h4>
                    <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                      &ldquo;എന്റെ ഏറ്റവും എളിയ ഈ സഹോദരന്മാരിൽ ഒരുവന് നിങ്ങൾ ഇത്
                      ചെയ്തുകൊടുത്തപ്പോൾ എനിക്കു തന്നെയാണ് ചെയ്തുതന്നത്&rdquo;
                      (മത്താ. 25 : 40)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-6 flex-1">
                  <div className="w-11 h-11 rounded-full bg-primary-light text-primary flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                    <List className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-charcoal mb-2">
                      ദൗത്യം
                    </h4>
                    <ul className="text-gray-700 text-sm sm:text-base space-y-1.5 leading-relaxed">
                      <li className="flex items-start gap-2">
                        <span className="text-primary font-bold">&bull;</span>
                        <span>
                          ജാതി മത വർണ്ണ വർഗ്ഗ ലിംഗ പ്രായഭേദമെന്യേ അനാഥർക്കും
                          ആലംബഹീനർക്കും പാർശ്വവൽക്കരിക്കപ്പെട്ടവർക്കും അഭയമേകുക.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary font-bold">&bull;</span>
                        <span>പ്രത്യാശയേകുക, ലക്ഷ്യമേകുക.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* News and Events Section */}
      {data.newsEvents.length > 0 && (
        <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <ScrollReveal animation="fade-up" className="text-center mb-10 sm:mb-12">
              <h6 className="text-primary text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] mb-2">
                News
              </h6>
              <h2 className="text-2xl sm:text-4xl font-bold text-charcoal tracking-tight">
                NEWS AND EVENTS
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.newsEvents.map((news, idx) => (
                <ScrollReveal
                  key={news._id}
                  animation="fade-up"
                  delay={(idx % 3) * 90}
                >
                  <article className="group h-full bg-white rounded-2xl shadow-md card-animated border border-gray-100 overflow-hidden flex flex-col">
                    <div className="aspect-[16/10] w-full overflow-hidden bg-gray-100">
                      <img
                        src={getUploadUrl('newsimages', news.image)}
                        alt={news.heading}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.currentTarget.src = '/img/IMG_6392.JPG';
                        }}
                      />
                    </div>
                    <div className="p-5 sm:p-6 flex-1 flex flex-col text-left">
                      <h5 className="text-lg font-bold text-charcoal mb-2 group-hover:text-primary transition-colors">
                        {news.heading}
                      </h5>
                      {news.date && (
                        <span className="text-xs sm:text-sm text-primary font-semibold inline-flex items-center gap-1.5 mb-2.5">
                          <Calendar className="w-4 h-4 shrink-0" />
                          {news.date}
                        </span>
                      )}
                      <p className="text-sm text-gray-600 leading-relaxed flex-1">
                        {news.description}
                      </p>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Word of God Section */}
      {data.bibleWords.length > 0 && (
        <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <ScrollReveal animation="fade-up" className="text-center mb-10 sm:mb-12">
              <h6 className="text-primary text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] mb-2">
                Bible
              </h6>
              <h2 className="text-2xl sm:text-4xl font-bold text-charcoal tracking-tight">
                WORD OF GOD
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.bibleWords.map((item, idx) => {
                const { day, month } = formatBibleDate(item.date);
                return (
                  <ScrollReveal
                    key={item._id}
                    animation="fade-up"
                    delay={(idx % 3) * 90}
                  >
                    <article className="group h-full bg-white rounded-2xl overflow-hidden shadow-md card-animated flex flex-col border border-gray-100">
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
                        <img
                          src={
                            item.image
                              ? getUploadUrl('bibleimages', item.image)
                              : '/img/IMG_6381.JPG'
                          }
                          alt={item.quote}
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => {
                            e.currentTarget.src = '/img/IMG_6381.JPG';
                          }}
                        />
                        <div className="absolute top-3 left-3 bg-primary text-white text-center px-3 py-1.5 rounded-lg shadow-md">
                          <div className="text-base font-bold leading-none">
                            {day}
                          </div>
                          <div className="text-[10px] font-semibold uppercase tracking-wider mt-0.5">
                            {month}
                          </div>
                        </div>
                      </div>
                      <div className="p-5 sm:p-6 flex-1 flex flex-col text-left">
                        <div className="flex items-center gap-2 text-primary text-xs sm:text-sm font-bold uppercase tracking-wider mb-2">
                          <BookOpen className="w-4 h-4 shrink-0" />
                          <span>{item.quote}</span>
                        </div>
                        <p className="text-charcoal font-medium text-sm sm:text-base leading-relaxed">
                          {item.verses}
                        </p>
                      </div>
                    </article>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
