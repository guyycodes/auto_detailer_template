import { Link } from 'react-router-dom'
import {
  Hammer, Sparkles, Shield, Droplets, Wind, Gauge,
  Award, Clock, MapPin, Users, Wrench,
  ArrowRight, Star, CheckCircle,
  Phone, ChevronDown, BadgePercent, BadgeCheck,
  Zap, Camera, MessageCircle
} from 'lucide-react'
import { useIntersectionObserver, useStaggeredIntersection } from '../hooks/useIntersectionObserver'
import { BookingWidget, JobPortalWidget, EstimateWidget } from '../hooks/useWidgetfied'
import SocialProof from '../components/SocialProof'

const SERVICES = [
  {
    icon: Hammer,
    title: 'Paintless Dent Removal',
    description: 'Professional PDR using specialized tools to massage dents from behind the panel. No fillers, no paint, factory finish preserved.',
    duration: '1-3 hours',
    price: 'From $85',
  },
  {
    icon: Sparkles,
    title: 'Full Auto Detailing',
    description: 'Complete interior and exterior detailing. Deep clean, clay bar, polish, wax, and interior shampoo for that new car feel.',
    duration: '4-8 hours',
    price: 'From $299',
  },
  {
    icon: Shield,
    title: 'Ceramic Coating',
    description: 'Long-lasting paint protection with professional-grade ceramic coating. Hydrophobic finish that lasts 2-5 years.',
    duration: '1-2 days',
    price: 'From $699',
  },
  {
    icon: Droplets,
    title: 'Paint Chip Repair',
    description: 'Precision touch-up for rock chips and minor scratches. Color-matched paint application to restore your vehicle\'s finish.',
    duration: '1-2 hours',
    price: 'From $65',
  },
  {
    icon: Wind,
    title: 'Windshield Repair',
    description: 'Quick and effective rock chip and crack repair. Prevents further damage and restores structural integrity.',
    duration: '30 min',
    price: 'From $75',
  },
  {
    icon: Gauge,
    title: 'Headlight Restoration',
    description: 'Remove oxidation and yellowing from headlights. Improve visibility and restore that crystal-clear look.',
    duration: '1 hour',
    price: 'From $95',
  },
]

const QUICK_BENEFITS = [
  { icon: Zap, label: 'Same-Day Service', desc: 'Most jobs completed in hours' },
  { icon: Camera, label: 'Text for Quote', desc: 'Send photos for instant estimate' },
  { icon: Shield, label: 'Lifetime Warranty', desc: 'On all PDR services' },
  { icon: MapPin, label: 'We Come to You', desc: 'Home, office, anywhere' },
]

const STATS = [
  { value: '5,000+', label: 'Vehicles Serviced' },
  { value: '8+', label: 'Years Experience' },
  { value: '98%', label: 'Customer Satisfaction' },
  { value: '5.0', label: 'Google Rating' },
]

const WHY_CHOOSE = [
  {
    icon: MapPin,
    title: 'We Come to You',
    description: 'Fully mobile service. We work at your home, office, or anywhere in the Denver metro area. No need to drive to a shop.',
  },
  {
    icon: Award,
    title: 'Certified Technicians',
    description: 'Our technicians are PDR-certified and trained in the latest detailing techniques. Your vehicle is in expert hands.',
  },
  {
    icon: Clock,
    title: 'Flexible Scheduling',
    description: 'Book online 24/7. Early morning, evening, and weekend appointments available to fit your busy schedule.',
  },
  {
    icon: BadgeCheck,
    title: 'Satisfaction Guaranteed',
    description: 'We stand behind our work. If you\'re not completely satisfied, we\'ll make it right. That\'s our promise.',
  },
]

export default function Home() {
  const heroObserver = useIntersectionObserver({ threshold: 0.05 })
  const estimateObserver = useIntersectionObserver({ threshold: 0.1 })
  const servicesObserver = useIntersectionObserver({ threshold: 0.1 })
  const whyObserver = useIntersectionObserver({ threshold: 0.1 })
  const aboutObserver = useIntersectionObserver({ threshold: 0.1 })
  const ctaObserver = useIntersectionObserver({ threshold: 0.1 })
  const { visibleItems: serviceVisible, setItemRef: setServiceRef } = useStaggeredIntersection(SERVICES.length)
  const { visibleItems: whyVisible, setItemRef: setWhyRef } = useStaggeredIntersection(WHY_CHOOSE.length)

  return (
    <>
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative min-h-screen bg-black overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 animate-[pulse_20s_ease-in-out_infinite]"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1601362840469-51e4d8d58785?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90"></div>
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent"></div>
        </div>

        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.02]">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(90deg, #0EA5E9 1px, transparent 1px),
            linear-gradient(180deg, #0EA5E9 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}></div>
        </div>

        {/* Hero Content */}
        <div
          ref={heroObserver.ref}
          className={`relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-4 animate-fade-up ${heroObserver.isVisible ? 'visible' : ''}`}
        >
          <div className="max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 mb-6">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
              <span className="text-accent-cyan/90 text-sm tracking-wider uppercase font-medium">
                Now Serving Denver Metro
              </span>
            </div>

            {/* Primary Headline */}
            <h1 className="text-5xl md:text-6xl lg:text-8xl font-display font-bold text-white mb-4 leading-[1] tracking-tight">
              <span className="bg-gradient-to-r from-white via-white to-neutral-400 bg-clip-text text-transparent">
                Precision
              </span>
              <span className="block font-light bg-gradient-to-r from-accent-cyan via-cyan-300 to-accent-cyan bg-clip-text text-transparent">
                Auto Care
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl text-white/70 font-light mb-4 tracking-wide">
              Mobile Auto Detailing & Paintless Dent Removal
            </p>
            <p className="text-base md:text-lg text-white/40 font-light leading-relaxed max-w-xl mx-auto mb-10">
              Professional-grade services delivered to your doorstep. 
              We bring the shop to you.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <BookingWidget
                id="hero-booking-widget"
              />
              <Link
                to="/services"
                className="group px-8 py-4 border border-accent-cyan/50 text-accent-cyan font-medium tracking-wider uppercase text-sm hover:bg-accent-cyan hover:text-black transition-all duration-300 backdrop-blur-sm rounded-sm flex items-center gap-2"
              >
                View Services
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Quick Benefits Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-12">
              {QUICK_BENEFITS.map((benefit, index) => {
                const Icon = benefit.icon
                return (
                  <div key={index} className="flex flex-col items-center gap-2 p-4 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10 hover:border-accent-cyan/30 transition-colors">
                    <Icon className="w-5 h-5 text-accent-cyan" />
                    <span className="text-xs font-semibold text-white/80 uppercase tracking-wider">{benefit.label}</span>
                    <span className="text-[10px] text-white/40">{benefit.desc}</span>
                  </div>
                )
              })}
            </div>

            {/* Trust Stats */}
            <div className="flex flex-wrap justify-center gap-8 md:gap-12">
              {STATS.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl md:text-3xl font-display font-bold text-white">{stat.value}</div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-white/40">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-white/30 animate-bounce">
            <ChevronDown className="w-6 h-6" />
          </div>
        </div>
      </section>

      {/* ==================== INSTANT ESTIMATE SECTION ==================== */}
      <section className="relative py-20 bg-neutral-900 border-y border-neutral-800 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent-cyan/5 via-transparent to-transparent"></div>
        <div className="container-custom relative z-10">
          <div
            ref={estimateObserver.ref}
            className={`grid lg:grid-cols-2 gap-12 items-center animate-fade-up ${estimateObserver.isVisible ? 'visible' : ''}`}
          >
            {/* Left: Text */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-px w-8 bg-accent-cyan"></div>
                <span className="text-accent-cyan text-sm uppercase tracking-wider font-medium">Get a Free Quote</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                Instant Estimate
              </h2>
              <p className="text-neutral-400 text-lg mb-6 leading-relaxed">
                Not sure about pricing? Use our instant estimate tool to get a ballpark figure 
                for your service. For the most accurate quote, text us photos of your vehicle.
              </p>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2 text-neutral-400">
                  <MessageCircle className="w-4 h-4 text-accent-cyan" />
                  <span>Text photos to <span className="text-white">(303) 555-0199</span></span>
                </div>
              </div>
            </div>

            {/* Right: Widget */}
            <div className="min-w-0 bg-neutral-800/50 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-neutral-700 overflow-hidden">
              <EstimateWidget id="home-estimate-widget" displayMode="inline" className="w-full max-w-full overflow-hidden" />
            </div>
          </div>
        </div>
      </section>

      {/* ==================== TRUST BADGES ==================== */}
      <section className="py-8 bg-black border-b border-neutral-800">
        <div className="container-custom">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {[
              { icon: BadgeCheck, label: 'PDR Certified' },
              { icon: Shield, label: 'Fully Insured' },
              { icon: MapPin, label: 'Mobile Service' },
              { icon: Star, label: '5.0 Google Rating' },
            ].map((item, index) => {
              const Icon = item.icon
              return (
                <div key={index} className="flex items-center gap-2 text-neutral-500">
                  <Icon className="w-5 h-5 text-accent-cyan" />
                  <span className="text-xs uppercase tracking-[0.15em] font-medium">{item.label}</span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ==================== SERVICES SECTION ==================== */}
      <section className="relative py-24 overflow-hidden bg-neutral-950">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent-cyan/5 via-transparent to-transparent"></div>
        <div className="container-custom relative z-10">
          <div
            ref={servicesObserver.ref}
            className={`text-center mb-16 animate-fade-up ${servicesObserver.isVisible ? 'visible' : ''}`}
          >
            <span className="text-accent-cyan text-sm uppercase tracking-[0.3em] font-medium mb-4 block">What We Offer</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              Our Services
            </h2>
            <p className="text-xl text-neutral-400 font-light max-w-2xl mx-auto">
              Professional automotive services tailored to restore and protect your vehicle
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, index) => {
              const Icon = service.icon
              return (
                <div
                  key={index}
                  ref={(el) => setServiceRef(index, el)}
                  data-item-id={index}
                  className={`group relative bg-neutral-900 p-6 rounded-xl border border-neutral-800 hover:border-accent-cyan/50 transition-all duration-300 hover:shadow-2xl hover:shadow-accent-cyan/5 hover:-translate-y-1 animate-fade-up ${serviceVisible[index] ? 'visible' : ''}`}
                  style={{ transitionDelay: `${index * 75}ms` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
                  <div className="relative">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-lg bg-neutral-800 flex items-center justify-center group-hover:bg-accent-cyan/10 transition-colors">
                        <Icon className="w-6 h-6 text-neutral-400 group-hover:text-accent-cyan transition-colors" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white group-hover:text-accent-cyan transition-colors">{service.title}</h3>
                        <span className="text-xs text-neutral-500 uppercase tracking-wider">{service.duration}</span>
                      </div>
                    </div>
                    <p className="text-neutral-400 text-sm leading-relaxed mb-4">{service.description}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-neutral-800">
                      <span className="text-accent-cyan font-semibold">{service.price}</span>
                      <BookingWidget id={`home-service-${index}-booking-widget`} />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent-cyan text-black font-semibold tracking-wider uppercase text-sm hover:bg-cyan-400 transition-all rounded-sm"
            >
              View All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== WHY CHOOSE SECTION ==================== */}
      <section className="relative py-24 bg-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent-cyan/5 via-transparent to-transparent"></div>
        <div className="container-custom relative z-10">
          <div
            ref={whyObserver.ref}
            className={`text-center mb-16 animate-fade-up ${whyObserver.isVisible ? 'visible' : ''}`}
          >
            <span className="text-accent-cyan text-sm uppercase tracking-[0.3em] font-medium mb-4 block">Why Us</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-neutral-900 mb-4">
              The Precision Difference
            </h2>
            <p className="text-xl text-neutral-500 font-light max-w-2xl mx-auto">
              Professional mobile auto care that comes to you
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE.map((item, index) => {
              const Icon = item.icon
              return (
                <div
                  key={index}
                  ref={(el) => setWhyRef(index, el)}
                  data-item-id={index}
                  className={`group p-8 rounded-2xl bg-neutral-50 hover:bg-neutral-100 transition-all duration-300 animate-fade-up ${whyVisible[index] ? 'visible' : ''}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="w-14 h-14 rounded-xl bg-white shadow-sm flex items-center justify-center mb-6 group-hover:shadow-md group-hover:scale-110 transition-all">
                    <Icon className="w-6 h-6 text-accent-cyan" />
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-900 mb-2">{item.title}</h3>
                  <p className="text-neutral-500 text-sm leading-relaxed">{item.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ==================== GOOGLE REVIEWS ==================== */}
      <SocialProof />

      {/* ==================== FINAL CTA ==================== */}
      <section className="relative py-24 bg-black overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent-cyan/10 via-transparent to-transparent"></div>
        <div className="container-custom relative z-10">
          <div
            ref={ctaObserver.ref}
            className={`max-w-3xl mx-auto text-center animate-fade-up ${ctaObserver.isVisible ? 'visible' : ''}`}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
              Ready to Transform Your Vehicle?
            </h2>
            <p className="text-xl text-neutral-400 mb-10">
              Book your mobile auto service today. We bring professional-grade results to your doorstep.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <BookingWidget id="cta-booking-widget" />
              <a 
                href="tel:+13035550199" 
                className="px-8 py-4 border border-neutral-700 text-white font-semibold tracking-wider uppercase text-sm hover:border-accent-cyan hover:text-accent-cyan transition-all rounded-sm flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                (303) 555-0199
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}