import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  HeartHandshake,
  Calendar,
  BookOpen,
} from 'lucide-react';
import api, { getUploadUrl } from '../../api/axios';

export default function HomePage() {
  const [data, setData] = useState({
    slider: [],
    newsEvents: [],
    thumbnails: [],
    bibleWords: [],
  });
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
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
      .then((res) => setData(res.data))
      .catch(() => toast.error('Failed to load homepage content'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (data.slider.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % data.slider.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [data.slider.length]);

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
    } catch (err) {
      toast.error(err.response?.data?.message || 'Submission failed');
    } finally {
      setSubmittingFood(false);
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

  const slides =
    data.slider.length > 0
      ? data.slider
      : [{ _id: 'fallback', image_name: 'CHRIST VILLA POOR HOME', image: '' }];

  return (
    <div>
      <section className="relative w-full h-[460px] sm:h-[580px] overflow-hidden bg-charcoal">
        {slides.map((slide, idx) => (
          <div
            key={slide._id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <img
              src={
                slide.image
                  ? getUploadUrl('images', slide.image)
                  : '/img/IMG_6381.JPG'
              }
              alt={slide.image_name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src = '/img/IMG_6381.JPG';
              }}
            />
            <div className="absolute inset-0 bg-black/45 flex flex-col items-center justify-center text-center px-4">
              <p className="text-primary text-xs sm:text-sm font-semibold uppercase tracking-[5px] mb-3">
                Archdiocese of Thrissur &bull; Est. 1947
              </p>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white max-w-4xl leading-tight drop-shadow">
                {slide.image_name || 'CHRIST VILLA POOR HOME'}
              </h1>
              <p className="text-gray-200 mt-4 max-w-2xl text-sm sm:text-base">
                &ldquo;Whatever you do to the least of these brethren, you do it for
                me&rdquo; (Mt. 25:40)
              </p>
            </div>
          </div>
        ))}

        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={() =>
                setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
              }
              aria-label="Previous slide"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-black/50 hover:bg-primary text-white rounded flex items-center justify-center transition"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              type="button"
              onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
              aria-label="Next slide"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-black/50 hover:bg-primary text-white rounded flex items-center justify-center transition"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}
      </section>

      <section className="max-w-6xl mx-auto px-4 -mt-12 relative z-30">
        <form
          onSubmit={handleFoodSubmit}
          className="bg-white shadow-xl rounded-lg p-6 sm:p-8 border-t-4 border-primary"
        >
          <div className="mb-4 flex items-center justify-between flex-wrap gap-2">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-charcoal">
              Sponsor a Meal / Food Donation
            </h2>
            <span className="text-xs text-gray-500">
              Select a date &amp; meal to serve our inmates
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <input
              type="text"
              placeholder="Your Name"
              value={foodForm.name}
              onChange={(e) => setFoodForm({ ...foodForm, name: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-primary text-sm text-charcoal"
              required
            />
            <input
              type="tel"
              placeholder="Contact No"
              value={foodForm.no}
              onChange={(e) => setFoodForm({ ...foodForm, no: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-primary text-sm text-charcoal"
              required
            />
            <input
              type="date"
              value={foodForm.date}
              onChange={(e) => setFoodForm({ ...foodForm, date: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-primary text-sm text-charcoal"
              required
            />
            <select
              value={foodForm.food}
              onChange={(e) => setFoodForm({ ...foodForm, food: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-primary text-sm text-charcoal bg-white"
              required
            >
              <option value="" disabled>
                Select Food
              </option>
              <option value="BreakFast">Break Fast</option>
              <option value="Lunch">Lunch</option>
              <option value="Tiffin">Tiffin</option>
              <option value="fullDay">Full Day</option>
            </select>
            <button
              type="submit"
              disabled={submittingFood}
              className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-6 rounded transition disabled:opacity-60"
            >
              {submittingFood ? 'Submitting...' : 'Submit'}
            </button>
          </div>
        </form>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 h-[380px] sm:h-[480px] rounded-lg overflow-hidden shadow-lg">
              <img
                src="/img/IMG_6381.JPG"
                alt="Christ Villa Poor Home"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 lg:-ml-16 mt-6 lg:mt-0 relative z-10">
              <div className="bg-white p-8 sm:p-12 rounded-lg shadow-xl">
                <h6 className="text-primary text-xs sm:text-sm font-semibold uppercase tracking-[5px] mb-2">
                  About Us
                </h6>
                <h2 className="text-3xl sm:text-4xl font-bold text-charcoal mb-5">
                  HISTORY
                </h2>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed text-justify mb-6">
                  A noble man gentle and steady in charitable deeds, (Then municipal
                  chairman of Thrissur) Mr. Lonappan S/o Palu Chackola donated the
                  property to the bishop to start an institute for the poor. Rev. Fr.
                  Antony Akkara was the one who undertook the task of building a
                  structure for the poor. 1947 Oct 3 was a remarkable day in the
                  history of Christ Villa Poor Homes. Bp. Rev. Dr. George Allappattu
                  blessed the Christ Villa Poor Homes. This institute is situated 5 km
                  north east of Thrissur town. Initially, the help of broadminded
                  people was the only strong foundation. We began our ministry with 10
                  inmates and this institution has given shelter to thousands of
                  destitutes irrespective of caste, creed and colour. Thrissur Catholic
                  Archbishop is our patron, the Board of trustees consists of 7
                  members, including the director appointed by the Archbishop
                  constitute the Christ Villa Poor Homes. Rev. Sisters from Carmelite
                  Religious Congregation (CMC) give voluntary leadership and service to
                  the day to day affairs of poor homes.
                </p>
                <Link
                  to="/about"
                  className="inline-block bg-primary hover:bg-primary-dark text-white font-medium text-sm px-6 py-3 rounded transition"
                >
                  Read More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h6 className="text-primary text-xs sm:text-sm font-semibold uppercase tracking-[5px] mb-2">
              Gallery
            </h6>
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal">
              PHOTO GALLERY
            </h2>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div key={n} className="aspect-square bg-gray-200 animate-pulse rounded-lg" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.thumbnails.map((album) => (
                <Link
                  key={album._id}
                  to={`/photoGallery/${album._id}`}
                  className="group relative aspect-square overflow-hidden rounded-lg shadow-md block"
                >
                  <img
                    src={getUploadUrl('thumbnail', album.thumbnail_image_file)}
                    alt={album.event_name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.src = '/img/IMG_6386.JPG';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent flex flex-col items-center justify-end p-6 text-center transition">
                    <h5 className="text-white font-semibold text-lg leading-snug mb-1">
                      {album.event_name}
                    </h5>
                    <span className="text-primary-light text-xs font-medium inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-primary" />
                      {album.event_date}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h6 className="text-primary text-xs sm:text-sm font-semibold uppercase tracking-[5px] mb-2">
              VISION
            </h6>
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal">
              VISION AND MISSION
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition p-8 sm:p-10 text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-primary-light text-primary flex items-center justify-center mb-5">
                <Compass className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-charcoal mb-2">VISION</h4>
              <p className="text-gray-600 text-sm sm:text-base mb-6">
                Whatever you do to the least of these brethren, you do it for me. (Mt.
                25/40)
              </p>
              <h4 className="text-xl font-bold text-charcoal mb-3">MISSION</h4>
              <ul className="text-gray-600 text-sm sm:text-base space-y-2 text-left max-w-md">
                <li>&bull; Be refuge to the destitute</li>
                <li>&bull; To wipe off tears of the marginalized</li>
                <li>&bull; Be a new sunrise to the derailed and hopeless.</li>
                <li>
                  &bull; To strengthen the girls, ladies and giving the old proper love
                  and care.
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition p-8 sm:p-10 text-center flex flex-col items-center font-malayalam">
              <div className="w-16 h-16 rounded-full bg-primary-light text-primary flex items-center justify-center mb-5">
                <HeartHandshake className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-charcoal mb-2">ദർശനം</h4>
              <p className="text-gray-700 text-base leading-relaxed mb-6">
                &ldquo;എന്റെ ഏറ്റവും എളിയ ഈ സഹോദരന്മാരിൽ ഒരുവന് നിങ്ങൾ ഇത്
                ചെയ്തുകൊടുത്തപ്പോൾ എനിക്കു തന്നെയാണ് ചെയ്തുതന്നത്&rdquo; (മത്താ. 25 :
                40)
              </p>
              <h4 className="text-xl font-bold text-charcoal mb-2">ദൗത്യം</h4>
              <p className="text-gray-700 text-base leading-relaxed">
                ജാതി മത വർണ്ണ വർഗ്ഗ ലിംഗ പ്രായഭേദമെന്യേ അനാഥർക്കും
                ആലംബഹീനർക്കും, പാർശ്വവൽക്കരിക്കപ്പെട്ടവർക്കും അഭയമേകുക,
                പ്രത്യാശയേകുക ലക്ഷ്യമേകുക.
              </p>
            </div>
          </div>
        </div>
      </section>

      {data.newsEvents.length > 0 && (
        <section className="py-16 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h6 className="text-primary text-xs sm:text-sm font-semibold uppercase tracking-[5px] mb-2">
                News
              </h6>
              <h2 className="text-3xl sm:text-4xl font-bold text-charcoal">
                NEWS AND EVENTS
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {data.newsEvents.map((news) => (
                <div
                  key={news._id}
                  className="bg-[#F9FAF8] rounded-lg shadow-sm hover:shadow-lg transition p-6 pt-12 relative mt-10 flex flex-col text-center border border-gray-100"
                >
                  <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-md mx-auto -mt-20 mb-4 bg-gray-100">
                    <img
                      src={getUploadUrl('newsimages', news.image)}
                      alt={news.heading}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = '/img/IMG_6392.JPG';
                      }}
                    />
                  </div>
                  <h5 className="text-lg font-semibold text-charcoal mb-2">
                    {news.heading}
                  </h5>
                  {news.date && (
                    <span className="text-xs text-primary font-medium mb-3">
                      {news.date}
                    </span>
                  )}
                  <p className="text-sm text-gray-600 leading-relaxed flex-1">
                    {news.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {data.bibleWords.length > 0 && (
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h6 className="text-primary text-xs sm:text-sm font-semibold uppercase tracking-[5px] mb-2">
                BIBLE
              </h6>
              <h2 className="text-3xl sm:text-4xl font-bold text-charcoal">
                WORD OF GOD
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {data.bibleWords.map((item) => {
                const { day, month } = formatBibleDate(item.date);
                return (
                  <article
                    key={item._id}
                    className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition flex flex-col"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={
                          item.image
                            ? getUploadUrl('bibleimages', item.image)
                            : '/img/IMG_6381.JPG'
                        }
                        alt={item.quote}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src = '/img/IMG_6381.JPG';
                        }}
                      />
                      <div className="absolute top-4 left-4 bg-primary text-white text-center px-3 py-2 rounded shadow">
                        <div className="text-lg font-bold leading-none">{day}</div>
                        <div className="text-[11px] uppercase tracking-wider mt-0.5">
                          {month}
                        </div>
                      </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center gap-2 text-primary text-xs font-semibold uppercase tracking-wider mb-2">
                        <BookOpen className="w-4 h-4" />
                        <span>{item.quote}</span>
                      </div>
                      <p className="text-charcoal font-medium text-base leading-relaxed">
                        {item.verses}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
