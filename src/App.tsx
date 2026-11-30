import { lazy, Suspense, useState, type FormEvent } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Baby,
  Brain,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Earth,
  Heart,
  HeartHandshake,
  Leaf,
  Lock,
  LockKeyhole,
  Mail,
  MapPin,
  Menu,
  Phone,
  Shield,
  ShieldCheck,
  Sparkles,
  UsersRound,
  Video,
  X,
} from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import doctorPortrait from './assets/siobhan-mccarthy.jpg'
import './App.css'

const PracticeMap = lazy(() => import('./PracticeMap'))

const navigation = [
  ['About Dr McCarthy', '#director'],
  ['Therapies', '#therapies'],
  ['Associates', '#associates'],
  ['Fees', '#fees'],
  ['Reviews', '#reviews'],
  ['Contact', '#consultation'],
]

const credentials = [
  'Doctorate in Clinical Psychology',
  'Fellow of the British Psychological Society',
  'HCPC registered · PYL18777',
  'MSc Health Psychology & MSc Systemic Therapy',
  'Enhanced DBS checked',
  'Senior BACP practitioner · MBACP',
  '25 years of clinical experience',
  'Top 3 UK rated · 82+ Google reviews',
]

const services = [
  {
    title: 'Adult psychotherapy',
    description:
      'A thoughtful space to work through anxiety, low mood, burnout, sleep difficulties and complex trauma.',
    tags: ['Anxiety', 'Depression', 'Work burnout'],
    modalities: ['CBT', 'EMDR', 'DBT'],
    image:
      'https://ukpsychologists.uk/wp-content/uploads/2021/02/adult-1.jpg',
    imageAlt: 'A quiet, light-filled room for a private therapy session',
    icon: Brain,
  },
  {
    title: 'Couples counselling',
    description:
      'Understand the patterns between you, rebuild trust and find a more connected way forward together.',
    tags: ['Communication', 'Trust recovery', 'Intimacy'],
    modalities: ['CBT', 'SYSTEMIC'],
    image:
      'https://ukpsychologists.uk/wp-content/uploads/2021/02/couples-1.jpg',
    imageAlt: 'A couple sitting together in a calm outdoor setting',
    icon: HeartHandshake,
  },
  {
    title: 'Child & adolescent',
    description:
      'Compassionate, joined-up support with school stress, emotional regulation and neurodiversity.',
    tags: ['School stress', 'Adolescent mood', 'Family support'],
    modalities: ['CBT', 'EMDR', 'SYSTEMIC'],
    image:
      'https://ukpsychologists.uk/wp-content/uploads/2021/02/children-1.jpg',
    imageAlt: 'A child playing outside in a green garden',
    icon: Baby,
  },
  {
    title: 'Perinatal & parenting',
    description:
      'Care for the changes and challenges of pregnancy, birth, early parenthood and family life.',
    tags: ['Postnatal care', 'Birth trauma', 'Parent guidance'],
    modalities: ['CBT', 'EMDR', 'SYSTEMIC'],
    image:
      'https://ukpsychologists.uk/wp-content/uploads/2021/02/perinatal-1.jpg',
    imageAlt: 'A parent holding their newborn baby close',
    icon: Heart,
  },
]

const reviews = [
  {
    name: 'Sarah W.',
    initials: 'SW',
    service: 'Adult psychotherapy',
    quote:
      'Warm, practical support and gentle empathy helped me make real progress over time.',
  },
  {
    name: 'Isabelle Marking',
    initials: 'IM',
    service: 'Adult psychotherapy',
    quote:
      'Kind, thoughtful guidance helped me understand myself and feel more hopeful.',
  },
  {
    name: 'Alex Boothman',
    initials: 'AB',
    service: 'Psychological therapy',
    quote:
      'A balance of compassion and honest challenge helped me find the support I needed.',
  },
  {
    name: 'Andrea Savva',
    initials: 'AS',
    service: 'Perinatal support',
    quote:
      'Sensitive support helped me feel comfortable working through a difficult time.',
  },
  {
    name: 'Chris Mason',
    initials: 'CM',
    service: 'Depression support',
    quote:
      'I valued the clinical, considered approach and the difference it made to my wellbeing.',
  },
  {
    name: 'Cora Griffin',
    initials: 'CG',
    service: 'Psychological therapy',
    quote:
      'I felt understood and gained the confidence to move into a more positive chapter.',
  },
]

const insurancePartners = [
  'Bupa',
  'AXA Health',
  'Aviva',
  'Cigna',
  'Aetna',
  'WPA',
  'Vitality',
  'Allianz',
]

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
}

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  return (
    <motion.div
      className={className}
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('ALL')
  const [bookingSubmitted, setBookingSubmitted] = useState(false)
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false)

  const visibleServices =
    activeFilter === 'ALL'
      ? services
      : services.filter((service) => service.modalities.includes(activeFilter))

  function handleBookingSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBookingSubmitted(true)
    event.currentTarget.reset()
  }

  function handleNewsletterSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNewsletterSubmitted(true)
    event.currentTarget.reset()
  }

  return (
    <>
      <header className="site-header">
        <div className="utility-bar">
          <div className="utility-inner">
            <div className="utility-contact">
              <a href="tel:07796530406">
                <Phone size={13} aria-hidden="true" />
                07796 530406
              </a>
              <a href="mailto:enquiries@ukpsychologists.uk">
                <Mail size={13} aria-hidden="true" />
                enquiries@ukpsychologists.uk
              </a>
              <span className="utility-location">
                <MapPin size={13} aria-hidden="true" />
                Dulwich Village, London SE21
              </span>
            </div>
            <div className="utility-trust">
              <span>HCPC registered</span>
              <span>BPS chartered</span>
            </div>
          </div>
        </div>
        <div className="nav-shell">
          <div className="nav-inner">
            <a className="brand" href="#top" aria-label="UK Psychologists home">
              <span className="brand-mark">
                <Leaf size={24} strokeWidth={1.7} aria-hidden="true" />
              </span>
              <span className="brand-copy">
                <span>UK Psychologists</span>
                <small>Dulwich clinical practice</small>
              </span>
            </a>
            <nav className="desktop-nav" aria-label="Main navigation">
              {navigation.map(([label, href]) => (
                <a key={label} href={href}>
                  {label}
                </a>
              ))}
            </nav>
            <a className="button button-small nav-cta" href="#consultation">
              Book consultation <ArrowRight size={15} aria-hidden="true" />
            </a>
            <button
              className="menu-toggle"
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
          <AnimatePresence>
            {menuOpen && (
              <motion.nav
                id="mobile-navigation"
                className="mobile-nav"
                aria-label="Mobile navigation"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22 }}
              >
                {navigation.map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    onClick={() => setMenuOpen(false)}
                  >
                    {label} <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ))}
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </header>

      <main id="top" className="min-h-screen bg-surface">
        <section className="hero-section">
          <div className="container hero-layout">
            <div className="hero-copy">
              <motion.div
                className="hero-kicker"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
              >
                <span className="status-dot" />
                Top Rated London Psychological Practice • Dulwich Village &amp; Online
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08 }}
              >
                Your mental health
                <br />
                in experienced,
                <br />
                reassuring hands.
              </motion.h1>
              <motion.p
                className="hero-intro"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16 }}
              >
                Evidence-based psychological care, psychotherapy and assessment
                grounded in 25+ years of senior NHS and private clinical
                practice. Led by Consultant Clinical Psychologist Dr Siobhan
                McCarthy.
              </motion.p>
              <motion.div
                className="hero-actions"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24 }}
              >
                <a className="hero-btn-primary" href="#consultation">
                  Book Initial Consultation
                  <Calendar size={16} aria-hidden="true" />
                </a>
                <a className="hero-btn-secondary" href="#director">
                  Meet Dr McCarthy &amp; Clinical Team
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </motion.div>
              <motion.div
                className="hero-trust"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.32 }}
              >
                <div className="hero-rating">
                  <span className="stars" aria-label="5 out of 5 stars">
                    ★★★★★
                  </span>
                  <div className="hero-rating-copy">
                    <strong>4.9 / 5.0</strong>
                    <span>120+ verified patient reviews</span>
                  </div>
                </div>
                <div className="hero-credential-pills">
                  <span className="credential-pill">
                    <Award size={14} aria-hidden="true" />
                    BPS Chartered
                  </span>
                  <span className="credential-pill">
                    <CheckCircle2 size={14} aria-hidden="true" />
                    HCPC: PY118777
                  </span>
                  <span className="credential-pill">
                    <Shield size={14} aria-hidden="true" />
                    Bupa • AXA • Aviva • WPA
                  </span>
                </div>
              </motion.div>
            </div>

            <motion.div
              className="hero-visual"
              initial={{ opacity: 0, scale: 0.97, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: 'easeOut' }}
            >
              <div className="hero-portrait-wrap">
                <div className="hero-circle-frame">
                  <img
                    src={doctorPortrait}
                    alt="Dr Siobhan McCarthy, Consultant Clinical Psychologist"
                    fetchPriority="high"
                  />
                </div>
                <div className="hero-portrait-caption">
                  <strong>Dr Siobhan McCarthy</strong>
                  <span>
                    Consultant Clinical Psychologist • Founder &amp; Clinical Lead
                  </span>
                </div>
              </div>
              <div className="hero-feature-grid">
                <div className="hero-feature-card">
                  <div className="hero-feature-head">
                    <span className="hero-feature-icon">
                      <Award size={15} aria-hidden="true" />
                    </span>
                    <strong>25+ Yrs</strong>
                  </div>
                  <p>Senior NHS &amp; Private Clinical Expertise</p>
                </div>
                <div className="hero-feature-card">
                  <div className="hero-feature-head">
                    <span className="hero-feature-icon">
                      <Video size={15} aria-hidden="true" />
                    </span>
                    <strong>In-Person &amp; Video</strong>
                  </div>
                  <p>Dulwich Village or encrypted telehealth</p>
                </div>
                <div className="hero-feature-card">
                  <div className="hero-feature-head">
                    <span className="hero-feature-icon">
                      <Lock size={15} aria-hidden="true" />
                    </span>
                    <strong>Absolute Discretion</strong>
                  </div>
                  <p>BPS &amp; Medical GDPR compliant care</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="press-strip" aria-label="Featured publications">
          <div className="container press-inner">
            <span className="eyebrow press-label">
              As featured in <span className="press-label-rule" />
            </span>
            <div className="press-logos" aria-label="National publications">
              <span className="press-metro">METRO</span>
              <span className="press-guardian">The Guardian</span>
              <span className="press-express">DAILY EXPRESS</span>
              <span className="press-take">take a break</span>
              <span className="press-sun">THE SUN</span>
              <span className="press-mirror">DAILY MIRROR</span>
            </div>
          </div>
        </section>

        <section className="leadership-section section-pad" id="director">
          <div className="container leadership-layout">
            <Reveal className="leadership-copy">
              <span className="eyebrow"><span /> Clinical leadership</span>
              <h2>
                Expertise that makes
                <br />
                <em>room to breathe.</em>
              </h2>
              <h3>
                Dr Siobhan McCarthy
                <span>Chartered Clinical Psychologist &amp; Systemic Family Psychotherapist</span>
              </h3>
              <p>
                With 25 years of experience across NHS and private practice,
                Dr McCarthy brings depth, curiosity and care to every
                consultation. Her work draws on proven approaches including
                CBT, EMDR and DBT, shaped around the person rather than a
                one-size-fits-all plan.
              </p>
              <p>
                Based in the heart of Dulwich Village, the practice also offers
                secure online appointments for people across the UK and
                internationally.
              </p>
              <div className="location-note">
                <span className="location-icon"><MapPin size={18} /></span>
                <span>
                  <strong>Consulting in Dulwich &amp; globally</strong>
                  A discreet local practice, with online care wherever you are.
                </span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </div>
              <a className="text-link leadership-link" href="#consultation">
                Arrange a private preliminary assessment <ArrowUpRight size={16} />
              </a>
            </Reveal>

            <Reveal className="credentials-panel" delay={0.12}>
              <div className="credentials-heading">
                <span className="credential-icon"><ShieldCheck size={21} /></span>
                <span className="eyebrow">The difference is in the detail</span>
                <h3>Why choose UK Psychologists?</h3>
                <p>
                  Stringent qualifications, NHS governance and a commitment to
                  thoughtful, individual care.
                </p>
              </div>
              <div className="credentials-grid">
                {credentials.map((credential, index) => (
                  <div className="credential-item" key={credential}>
                    <span className="credential-number">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{credential}</span>
                    <Check size={15} aria-hidden="true" />
                  </div>
                ))}
              </div>
              <div className="credential-foot">
                <BadgeCheck size={16} />
                Regulated and accountable clinical care
              </div>
            </Reveal>
          </div>
        </section>

        <section className="services-section section-pad" id="therapies">
          <div className="container">
            <Reveal className="section-heading-row">
              <div className="section-heading">
                <span className="eyebrow"><span /> Therapy, shaped around you</span>
                <h2>
                  Therapies to help you
                  <br />
                  <em>move forward.</em>
                </h2>
              </div>
              <p>
                Every person and every story is different. We’ll take time to
                understand what’s happening and explore what kind of support
                feels right.
              </p>
            </Reveal>
            <div className="filter-toolbar">
              <div className="filter-intro">
                <span>Explore by approach</span>
                <ChevronDown size={15} aria-hidden="true" />
              </div>
              <div className="filter-tabs" role="group" aria-label="Filter therapies by approach">
                {['ALL', 'CBT', 'EMDR', 'DBT', 'SYSTEMIC'].map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    className={activeFilter === filter ? 'filter-chip active' : 'filter-chip'}
                    aria-pressed={activeFilter === filter}
                    onClick={() => setActiveFilter(filter)}
                  >
                    {filter === 'ALL' ? 'All therapies' : filter}
                  </button>
                ))}
              </div>
            </div>
            <motion.div layout className="services-grid">
              <AnimatePresence mode="popLayout">
                {visibleServices.map((service, index) => {
                  const ServiceIcon = service.icon
                  return (
                    <motion.article
                      className="service-card"
                      key={service.title}
                      layout
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.28, delay: index * 0.045 }}
                    >
                      <div className="service-image">
                        <img src={service.image} alt={service.imageAlt} loading="lazy" />
                        <span className="service-index">0{index + 1}</span>
                        <span className="service-icon"><ServiceIcon size={18} /></span>
                      </div>
                      <div className="service-content">
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                        <div className="service-tags">
                          {service.tags.map((tag) => <span key={tag}>{tag}</span>)}
                        </div>
                        <a className="service-link" href="#consultation">
                          Find out more <ArrowRight size={15} />
                        </a>
                      </div>
                    </motion.article>
                  )
                })}
              </AnimatePresence>
            </motion.div>
            <div className="services-footnote">
              <Sparkles size={16} />
              <span>Not sure where to start? We can help you find the right fit.</span>
              <a href="#consultation">Talk to our team <ArrowRight size={14} /></a>
            </div>
          </div>
        </section>

        <section className="promise-section">
          <div className="container promise-inner">
            <Reveal className="promise-heading">
              <span className="eyebrow eyebrow-light"><span /> What you can expect</span>
              <h2>
                A considered approach,
                <br />
                from first conversation <em>on.</em>
              </h2>
              <p>
                A steady, experienced team—offering room to talk, space to
                reflect, and support grounded in evidence.
              </p>
            </Reveal>
            <div className="promise-grid">
              {[
                {
                  icon: Clock3,
                  number: '15–20+',
                  title: 'Years of clinical depth',
                  text: 'Senior doctoral-grade psychologists with experience across complex needs.',
                },
                {
                  icon: ShieldCheck,
                  number: '01',
                  title: 'Vetted & trusted clinicians',
                  text: 'Handpicked for clinical precision, integrity and human warmth.',
                },
                {
                  icon: Sparkles,
                  number: 'CPD',
                  title: 'Evidence-led, always',
                  text: 'Ongoing training keeps our practice grounded in effective therapies.',
                },
              ].map(({ icon: Icon, number, title, text }, index) => (
                <Reveal key={title} className="promise-card" delay={index * 0.08}>
                  <span className="promise-icon"><Icon size={21} /></span>
                  <span className="promise-number">{number}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <span className="promise-line" />
                </Reveal>
              ))}
            </div>
          </div>
          <span className="promise-watermark" aria-hidden="true"><Leaf /></span>
        </section>

        <section className="reviews-section section-pad" id="reviews">
          <div className="container">
            <Reveal className="reviews-heading">
              <div>
                <span className="eyebrow"><span /> Words from our clients</span>
                <h2>Trust built <em>one conversation at a time.</em></h2>
              </div>
              <a
                className="google-rating"
                href="https://www.google.com/maps/place/Dr+Siobhan+McCarthy/@51.4521875,-0.0852929,15z"
                target="_blank"
                rel="noreferrer"
              >
                <span className="google-stars">★★★★★</span>
                <strong>4.9 <small>/ 5.0</small></strong>
                <span className="rating-caption">Excellent · 82+ Google reviews</span>
                <ArrowUpRight size={15} />
              </a>
            </Reveal>
            <div className="reviews-grid">
              {reviews.map((review, index) => (
                <Reveal key={review.name} className="review-card" delay={(index % 3) * 0.06}>
                  <div className="review-top">
                    <span className="review-quote-mark">“</span>
                    <span className="review-stars" aria-label="5 out of 5 stars">★★★★★</span>
                  </div>
                  <blockquote>{review.quote}</blockquote>
                  <div className="review-footer">
                    <span className="review-avatar">{review.initials}</span>
                    <span className="review-person">
                      <strong>{review.name}</strong>
                      <small>{review.service}</small>
                    </span>
                    <span className="verified-tag"><BadgeCheck size={13} /> Google</span>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="review-disclaimer">
              Review excerpts are shortened for clarity. Read the original feedback on{' '}
              <a
                href="https://www.google.com/maps/place/Dr+Siobhan+McCarthy/@51.4521875,-0.0852929,15z"
                target="_blank"
                rel="noreferrer"
              >
                Google <ArrowUpRight size={12} />
              </a>
              .
            </p>
          </div>
        </section>

        <section className="fees-section section-pad" id="fees">
          <div className="container fees-layout">
            <Reveal className="fees-intro">
              <span className="eyebrow"><span /> Clear from the outset</span>
              <h2>
                Good care.
                <br />
                <em>Clear fees.</em>
              </h2>
              <p>
                We’ll be open about costs from the first conversation, so you
                can decide what works for you.
              </p>
              <div className="fee-note">
                <span className="fee-note-icon"><LockKeyhole size={17} /></span>
                <div>
                  <strong>A note on availability</strong>
                  <p>
                    If Dr McCarthy is at capacity, she can recommend a senior
                    associate. Please let us know if you would prefer not to
                    receive a referral.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal className="fees-content" delay={0.12}>
              <div className="fee-card">
                <div className="fee-card-heading">
                  <span className="fee-category-icon"><Brain size={18} /></span>
                  <span>
                    <small>50-minute appointment</small>
                    <strong>Individual psychotherapy</strong>
                  </span>
                </div>
                <div className="fee-row">
                  <span>Dr Siobhan McCarthy</span><strong>£220</strong>
                </div>
                <div className="fee-row">
                  <span>Senior associate psychologist</span><strong>£150</strong>
                </div>
              </div>
              <div className="fee-card">
                <div className="fee-card-heading">
                  <span className="fee-category-icon"><UsersRound size={18} /></span>
                  <span>
                    <small>Couples &amp; family appointments</small>
                    <strong>Relational therapy</strong>
                  </span>
                </div>
                <div className="fee-row">
                  <span>Dr Siobhan McCarthy</span><strong>£250</strong>
                </div>
                <div className="fee-row">
                  <span>Senior associate psychologist</span><strong>£170</strong>
                </div>
              </div>
              <div className="insurance-panel">
                <span className="eyebrow">Private health insurance</span>
                <p>We work with a number of leading providers.</p>
                <div className="insurance-logos">
                  {insurancePartners.map((partner) => <span key={partner}>{partner}</span>)}
                </div>
              </div>
              <div className="cancellation-note">
                <Clock3 size={17} />
                <p><strong>Practice cancellation policy</strong> Please give at least 48 hours’ notice if you need to cancel or rearrange a session.</p>
                <a href="https://ukpsychologists.uk/cancelation-policy/" target="_blank" rel="noreferrer" aria-label="Read the cancellation policy">
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="team-section section-pad" id="associates">
          <div className="container">
            <Reveal className="team-heading">
              <div>
                <span className="eyebrow"><span /> A close-knit clinical team</span>
                <h2>Meet our senior <em>associates.</em></h2>
              </div>
              <p>
                Each clinician brings their own expertise, with the shared
                values of rigour, care and respect.
              </p>
            </Reveal>
            <div className="team-grid">
              <Reveal className="team-card">
                <div className="team-portrait">
                  <img
                    src="https://ukpsychologists.uk/wp-content/uploads/2021/02/diana.jpg"
                    alt="Dr Diana, associate clinical psychologist"
                    loading="lazy"
                  />
                  <span className="team-label">Senior associate</span>
                </div>
                <div className="team-card-body">
                  <span className="eyebrow">Clinical psychologist</span>
                  <h3>Dr Diana</h3>
                  <p>
                    Adult CBT, trauma processing and interpersonal dynamics,
                    held within a warm and collaborative approach.
                  </p>
                  <a href="#consultation">Meet Dr Diana <ArrowRight size={15} /></a>
                </div>
              </Reveal>
              <Reveal className="team-card" delay={0.08}>
                <div className="team-portrait">
                  <img
                    src="https://ukpsychologists.uk/wp-content/uploads/2021/02/Jamie.jpg"
                    alt="Dr Jamie, associate counselling psychologist"
                    loading="lazy"
                  />
                  <span className="team-label">Senior associate</span>
                </div>
                <div className="team-card-body">
                  <span className="eyebrow">Counselling psychologist</span>
                  <h3>Dr Jamie</h3>
                  <p>
                    Adolescent transitions, relationship counselling and
                    anxiety disorders, with space to feel heard.
                  </p>
                  <a href="#consultation">Meet Dr Jamie <ArrowRight size={15} /></a>
                </div>
              </Reveal>
              <Reveal className="join-card" delay={0.16}>
                <div className="join-art" aria-hidden="true">
                  <span className="join-orbit orbit-one" />
                  <span className="join-orbit orbit-two" />
                  <Leaf size={36} strokeWidth={1.2} />
                </div>
                <span className="eyebrow eyebrow-light">For practitioners</span>
                <h3>Good people do their best work together.</h3>
                <p>
                  Are you a psychologist looking for a thoughtful, experienced
                  clinical community?
                </p>
                <a
                  className="button button-light"
                  href="mailto:enquiries@ukpsychologists.uk?subject=Practitioner%20enquiry"
                >
                  Practitioner enquiries <ArrowUpRight size={16} />
                </a>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="booking-section section-pad" id="consultation">
          <div className="container booking-layout">
            <Reveal className="booking-form-wrap">
              <span className="eyebrow"><span /> A confidential first step</span>
              <h2>
                Start a <em>conversation.</em>
              </h2>
              <p className="booking-intro">
                Tell us a little about what you’re looking for. Our team will
                help you explore the next step.
              </p>
              <form className="booking-form" onSubmit={handleBookingSubmit}>
                <div className="form-grid">
                  <label>
                    First name <span>*</span>
                    <input name="firstName" type="text" autoComplete="given-name" placeholder="Your first name" required />
                  </label>
                  <label>
                    Last name <span>*</span>
                    <input name="lastName" type="text" autoComplete="family-name" placeholder="Your last name" required />
                  </label>
                  <label>
                    Email address <span>*</span>
                    <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
                  </label>
                  <label>
                    Phone number
                    <input name="phone" type="tel" autoComplete="tel" placeholder="07700 900000" />
                  </label>
                  <label>
                    Support you’re looking for <span>*</span>
                    <select name="service" defaultValue="" required>
                      <option value="" disabled>Select a service</option>
                      <option>Adult psychotherapy</option>
                      <option>Couples counselling</option>
                      <option>Child &amp; adolescent therapy</option>
                      <option>Perinatal &amp; parenting support</option>
                      <option>Not sure yet</option>
                    </select>
                  </label>
                  <label>
                    Consultation mode <span>*</span>
                    <select name="mode" defaultValue="" required>
                      <option value="" disabled>Choose an option</option>
                      <option>In-person · Dulwich</option>
                      <option>Online · UK-wide</option>
                    </select>
                  </label>
                  <label className="form-full">
                    Clinician preference
                    <select name="clinician" defaultValue="No preference">
                      <option>No preference</option>
                      <option>Dr Siobhan McCarthy</option>
                      <option>Senior associate psychologist</option>
                    </select>
                  </label>
                  <label className="form-full">
                    Anything you’d like us to know?
                    <textarea
                      name="message"
                      rows={3}
                      placeholder="Share only what feels comfortable at this stage."
                    />
                    <small className="field-note">
                      Please avoid including sensitive or urgent medical details.
                    </small>
                  </label>
                </div>
                <button className="button submit-button" type="submit">
                  Send a confidential enquiry <ArrowRight size={17} />
                </button>
                <p className="privacy-note">
                  <LockKeyhole size={14} />
                  Your information is treated with care. This preview does not
                  send or store form data.
                </p>
                <AnimatePresence>
                  {bookingSubmitted && (
                    <motion.div
                      className="form-success"
                      role="status"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                    >
                      <span><Check size={16} /></span>
                      <p>
                        Thank you. Your details passed validation, but this
                        preview does not send enquiries. Please call{' '}
                        <a href="tel:07796530406">07796 530406</a> or email{' '}
                        <a href="mailto:enquiries@ukpsychologists.uk">the practice</a>.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </Reveal>

            <Reveal className="practice-column" delay={0.12}>
              <div className="practice-card">
                <div className="practice-card-heading">
                  <span className="practice-mark"><Leaf size={21} /></span>
                  <span>
                    <span className="eyebrow">A quiet place to begin</span>
                    <h3>Dulwich clinical practice</h3>
                  </span>
                </div>
                <div className="practice-details">
                  <div>
                    <MapPin size={18} />
                    <span>
                      <strong>Find us in Dulwich Village</strong>
                      Gilkes Crescent, London SE21 7BP
                    </span>
                  </div>
                  <div>
                    <Phone size={18} />
                    <span>
                      <strong>Appointments &amp; enquiries</strong>
                      <a href="tel:07796530406">07796 530406</a>
                    </span>
                  </div>
                  <div>
                    <Mail size={18} />
                    <span>
                      <strong>Write to the practice</strong>
                      <a href="mailto:enquiries@ukpsychologists.uk">enquiries@ukpsychologists.uk</a>
                    </span>
                  </div>
                </div>
                <div className="map-card">
                  <Suspense fallback={<div className="practice-map-loading" role="status">Loading OpenStreetMap…</div>}>
                    <PracticeMap />
                  </Suspense>
                </div>
              </div>
              <div className="newsletter-card">
                <div className="newsletter-icon"><Mail size={19} /></div>
                <span className="eyebrow">Notes for better wellbeing</span>
                <h3>Clinical insights, thoughtfully delivered.</h3>
                <p>Occasional articles and practice updates, straight to your inbox.</p>
                <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
                  <label className="sr-only" htmlFor="newsletter-email">Email address</label>
                  <input id="newsletter-email" name="newsletterEmail" type="email" placeholder="Your email address" required />
                  <button type="submit" aria-label="Sign up for the newsletter">
                    <ArrowRight size={17} />
                  </button>
                </form>
                <AnimatePresence>
                  {newsletterSubmitted && (
                    <motion.p
                      className="newsletter-success"
                      role="status"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                    >
                      Thank you for your interest. Newsletter sign-up isn’t connected in this preview.
                    </motion.p>
                  )}
                </AnimatePresence>
                <span className="newsletter-foot"><ShieldCheck size={13} /> No spam. Unsubscribe at any time.</span>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand-column">
            <a className="brand brand-footer" href="#top">
              <span className="brand-mark">
                <Leaf size={24} strokeWidth={1.7} aria-hidden="true" />
              </span>
              <span className="brand-copy">
                <span>UK Psychologists</span>
                <small>Dulwich clinical practice</small>
              </span>
            </a>
            <p>
              Thoughtful, evidence-based psychology for individuals, couples
              and families.
            </p>
            <span className="footer-registration">
              <ShieldCheck size={14} /> HCPC registered practice
            </span>
          </div>
          <div className="footer-links">
            <h4>Therapies</h4>
            <a href="#therapies">Adult psychotherapy</a>
            <a href="#therapies">Couples counselling</a>
            <a href="#therapies">Child &amp; adolescent</a>
            <a href="#therapies">Perinatal &amp; parenting</a>
          </div>
          <div className="footer-links">
            <h4>The practice</h4>
            <a href="#director">About Dr McCarthy</a>
            <a href="#associates">Our associates</a>
            <a href="#fees">Fees &amp; insurance</a>
            <a href="#reviews">Client reviews</a>
          </div>
          <div className="footer-contact">
            <h4>Get in touch</h4>
            <a href="tel:07796530406"><Phone size={15} />07796 530406</a>
            <a href="mailto:enquiries@ukpsychologists.uk"><Mail size={15} />Email the practice</a>
            <span><MapPin size={15} />Dulwich Village, London SE21</span>
            <a className="footer-book" href="#consultation">Arrange a consultation <ArrowRight size={15} /></a>
          </div>
        </div>
        <div className="container footer-accreditations">
          <span>HCPC</span><span>BPS</span><span>BACP</span>
          <span className="footer-accreditation-copy">
            Registered, accountable and committed to professional standards.
          </span>
        </div>
        <div className="footer-bottom">
          <div className="container footer-bottom-inner">
            <span>© 2026 UK Psychologists · Dr Siobhan McCarthy &amp; Associates</span>
            <div><a href="#consultation">Privacy</a><a href="#consultation">Terms</a><a href="https://ukpsychologists.uk/cancelation-policy/" target="_blank" rel="noreferrer">Cancellation policy</a></div>
            <span className="footer-made"><Earth size={13} /> Care in Dulwich &amp; beyond</span>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
