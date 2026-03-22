import { Link } from 'react-router-dom'
import {
  Phone, Mail, MapPin, Clock,
  ArrowRight, CheckCircle,
  Facebook, Instagram, Youtube,
  MessageSquare
} from 'lucide-react'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'
import { JobPortalWidget, EstimateWidget } from '../hooks/useWidgetfied'

const CONTACT_INFO = [
  {
    icon: Phone,
    title: 'Phone',
    details: '(303) 555-0199',
    link: 'tel:+13035550199',
  },
  {
    icon: Mail,
    title: 'Email',
    details: 'book@precisionautocare.com',
    link: 'mailto:book@precisionautocare.com',
  },
  {
    icon: MapPin,
    title: 'Service Area',
    details: 'Denver Metro Area\nWe Come to You!',
    link: null,
  },
  {
    icon: Clock,
    title: 'Hours',
    details: 'Mon–Fri: 8AM–6PM\nSat: 9AM–4PM\nSun: Closed',
    link: null,
  },
]

const SOCIAL_LINKS = [
  { icon: Facebook, href: 'https://facebook.com/precisionautocare', label: 'Facebook' },
  { icon: Instagram, href: 'https://instagram.com/precisionautocare', label: 'Instagram' },
  { icon: Youtube, href: 'https://youtube.com/@precisionautocare', label: 'YouTube' },
]

export default function Contact() {
  const heroObserver = useIntersectionObserver({ threshold: 0.1 })
  const formObserver = useIntersectionObserver({ threshold: 0.1 })
  const mapObserver = useIntersectionObserver({ threshold: 0.1 })
  const ctaObserver = useIntersectionObserver({ threshold: 0.1 })

  return (
    <>
      {/* Hero */}
      <section className="relative py-32 bg-black overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-neutral-900 to-black"></div>
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(30deg, #0EA5E9 12%, transparent 12.5%, transparent 87%, #0EA5E9 87.5%, #0EA5E9),
            linear-gradient(150deg, #0EA5E9 12%, transparent 12.5%, transparent 87%, #0EA5E9 87.5%, #0EA5E9)`,
            backgroundSize: '80px 140px',
          }}></div>
        </div>
        <div
          ref={heroObserver.ref}
          className={`relative z-10 container-custom text-center animate-fade-up ${heroObserver.isVisible ? 'visible' : ''}`}
        >
          <span className="inline-block text-accent-cyan text-sm tracking-[0.3em] uppercase font-light mb-6">
            Get In Touch
          </span>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-light text-white mb-6">
            Book Your <span className="text-accent-cyan">Service</span>
          </h1>
          <div className="h-px w-24 bg-accent-cyan mx-auto my-8"></div>
          <p className="text-xl text-neutral-400 font-light max-w-2xl mx-auto">
            Ready to transform your vehicle? Get an instant estimate or book your appointment today.
          </p>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="py-32 bg-white overflow-hidden">
        <div className="container-custom">
          <div
            ref={formObserver.ref}
            className={`grid lg:grid-cols-5 gap-16 animate-fade-up ${formObserver.isVisible ? 'visible' : ''}`}
          >
            {/* Main Content - Estimate Widget */}
            <div className="lg:col-span-3 min-w-0">
              <h2 className="text-3xl font-display font-light text-neutral-900 mb-2">
                Get a Free Estimate
              </h2>
              <div className="h-px w-16 bg-accent-cyan mb-4"></div>
              <p className="text-neutral-500 mb-8">
                Use our instant estimate tool to get a ballpark figure for your service. 
                For the most accurate quote, text photos to (303) 555-0199.
              </p>

              <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-4 sm:p-8 overflow-hidden">
                <EstimateWidget id="contact-main-estimate-widget" displayMode="inline" className="w-full max-w-full overflow-hidden" />
              </div>

              {/* Text Quote Alternative */}
              <div className="mt-8 flex items-start gap-4 p-6 bg-neutral-900 text-white rounded-xl">
                <div className="w-12 h-12 rounded-full bg-accent-cyan/20 flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-5 h-5 text-accent-cyan" />
                </div>
                <div>
                  <h4 className="text-lg font-medium mb-2">Prefer a Custom Quote?</h4>
                  <p className="text-neutral-300 text-sm leading-relaxed mb-3">
                    Text photos of your vehicle's damage to (303) 555-0199 and we'll reply with a detailed quote within 2 hours.
                  </p>
                  <a 
                    href="sms:+13035550199?body=Hi, I'd like a quote for my vehicle. Here are photos of the damage."
                    className="inline-flex items-center gap-2 text-accent-cyan text-sm hover:text-white transition-colors"
                  >
                    Click to text now
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-8">
              {/* Contact Details */}
              <div className="border border-neutral-200 p-8">
                <h3 className="text-2xl font-display font-light text-neutral-900 mb-2">Contact Details</h3>
                <div className="h-px w-16 bg-accent-cyan mb-6"></div>
                <div className="space-y-6">
                  {CONTACT_INFO.map((info, index) => {
                    const Icon = info.icon
                    return (
                      <div key={index} className="flex items-start gap-4">
                        <div className="w-10 h-10 border border-neutral-300 rounded-full flex items-center justify-center flex-shrink-0">
                          <Icon className="w-4 h-4 text-accent-cyan" />
                        </div>
                        <div>
                          <h4 className="text-sm uppercase tracking-wider text-neutral-700 mb-1 font-light">{info.title}</h4>
                          {info.link ? (
                            <a
                              href={info.link}
                              className="text-neutral-600 hover:text-accent-cyan transition-colors whitespace-pre-line font-light"
                            >
                              {info.details}
                            </a>
                          ) : (
                            <p className="text-neutral-600 whitespace-pre-line font-light">{info.details}</p>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Social Links */}
              <div className="border border-neutral-200 p-8">
                <h3 className="text-2xl font-display font-light text-neutral-900 mb-2">Connect</h3>
                <div className="h-px w-16 bg-accent-cyan mb-6"></div>
                <p className="text-neutral-600 mb-6 font-light">
                  Follow for before/after photos, tips, and special offers
                </p>
                <div className="flex gap-3 justify-center">
                  {SOCIAL_LINKS.map((social) => {
                    const Icon = social.icon
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="w-12 h-12 border border-neutral-300 rounded-full flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all duration-300"
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    )
                  })}
                </div>
              </div>

              {/* Portal Widget */}
              <div className="border border-accent-cyan/30 p-8 text-center flex flex-col items-center">
                <h4 className="text-lg font-medium mb-3 tracking-wide">Client Portal</h4>
                <p className="text-neutral-500 font-light text-sm mb-4">
                  Access your service history, upcoming appointments, and account details.
                </p>
                <JobPortalWidget
                  id="contact-portal-widget"
                  displayMode="button"
                  className="flex justify-center"
                />
                <p className="text-neutral-400 text-xs mt-2 tracking-wider uppercase">Client Portal</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="relative">
        <div
          ref={mapObserver.ref}
          className={`animate-fade-in ${mapObserver.isVisible ? 'visible' : ''}`}
        >
          <div className="h-[400px] bg-neutral-900 relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d196237.06774314784!2d-105.21490146204107!3d39.727213186063246!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x876b80aa231f17cf%3A0x118ef4f8278a36d6!2sDenver%2C%20CO!5e0!3m2!1sen!2sus!4v1702830000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Precision Auto Care Service Area"
              className="w-full h-full"
            ></iframe>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-8">
              <div className="container-custom flex items-center justify-between">
                <div className="text-white">
                  <h3 className="text-xl font-display font-light mb-1">Denver Metro Service Area</h3>
                  <p className="text-neutral-300 text-sm font-light">We come to you — home, office, or anywhere in the metro area</p>
                </div>
                <a
                  href="https://www.google.com/maps/place/Denver,+CO"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-2 text-accent-cyan text-sm uppercase tracking-wider hover:text-white transition-colors"
                >
                  View Area <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-b from-neutral-900 to-black">
        <div
          ref={ctaObserver.ref}
          className={`container-custom text-center animate-fade-up ${ctaObserver.isVisible ? 'visible' : ''}`}
        >
          <h2 className="text-3xl md:text-4xl font-display font-light text-white mb-6">
            Let's Get Your Vehicle Looking Its Best
          </h2>
          <div className="h-px w-32 bg-accent-cyan mx-auto my-8"></div>
          <p className="text-xl text-neutral-300 font-light mb-10 max-w-2xl mx-auto">
            Experience the convenience of professional mobile auto care.
          </p>
          <a
            href="tel:+13035550199"
            className="inline-flex items-center gap-3 text-accent-cyan font-medium tracking-wider uppercase text-sm hover:text-white transition-colors"
          >
            Call Direct: (303) 555-0199
          </a>
        </div>
      </section>
    </>
  )
}