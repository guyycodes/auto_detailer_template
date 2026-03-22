import {
  Award, Wrench, Shield, BookOpen, Clock,
  CheckCircle, Users, MapPin, Car, Star
} from 'lucide-react'
import { useIntersectionObserver, useStaggeredIntersection } from '../hooks/useIntersectionObserver'
import { BookingWidget, JobPortalWidget } from '../hooks/useWidgetfied'

const CREDENTIALS = [
  {
    icon: Award,
    title: 'PDR Certified',
    description: 'Nationally certified in Paintless Dent Removal with advanced training from leading PDR academies.',
  },
  {
    icon: BookOpen,
    title: 'Detailing Certification',
    description: 'Trained and certified in professional auto detailing techniques, ceramic coating application, and paint correction.',
  },
  {
    icon: Wrench,
    title: '8+ Years Experience',
    description: 'Over 8 years of hands-on experience servicing thousands of vehicles across the Denver metro area.',
  },
  {
    icon: Shield,
    title: 'Fully Insured',
    description: 'Comprehensive liability and business insurance for your complete peace of mind.',
  },
]

const VALUES = [
  {
    title: 'Quality First',
    description: 'We never cut corners. Every vehicle receives the same meticulous attention to detail we\'d give our own.',
  },
  {
    title: 'Customer Convenience',
    description: 'Your time is valuable. That\'s why we bring our fully-equipped mobile service directly to you.',
  },
  {
    title: 'Transparent Pricing',
    description: 'No surprises, no hidden fees. We provide detailed quotes upfront and explain exactly what you\'re paying for.',
  },
  {
    title: 'Eco-Conscious Practices',
    description: 'We use water reclamation systems and eco-friendly products whenever possible to minimize environmental impact.',
  },
]

const TIMELINE = [
  { year: '2016', event: 'Started as a mobile detailing service with one van' },
  { year: '2017', event: 'Added PDR services after completing certification' },
  { year: '2018', event: 'Expanded service area to cover full Denver metro' },
  { year: '2019', event: 'Introduced ceramic coating services' },
  { year: '2021', event: 'Reached 2,500 vehicles serviced milestone' },
  { year: '2023', event: 'Achieved 5.0 Google rating with 200+ reviews' },
  { year: '2024', event: 'Expanded team to 3 certified technicians' },
]

export default function About() {
  const heroObserver = useIntersectionObserver({ threshold: 0.1 })
  const storyObserver = useIntersectionObserver({ threshold: 0.1 })
  const credObserver = useIntersectionObserver({ threshold: 0.1 })
  const valuesObserver = useIntersectionObserver({ threshold: 0.1 })
  const timelineObserver = useIntersectionObserver({ threshold: 0.1 })
  const ctaObserver = useIntersectionObserver({ threshold: 0.1 })
  const { visibleItems: credVisible, setItemRef: setCredRef } = useStaggeredIntersection(CREDENTIALS.length)
  const { visibleItems: valuesVisible, setItemRef: setValuesRef } = useStaggeredIntersection(VALUES.length)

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
            Our Story
          </span>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-light text-white mb-6">
            About <span className="text-accent-cyan">Us</span>
          </h1>
          <div className="h-px w-24 bg-accent-cyan mx-auto my-8"></div>
          <p className="text-xl text-neutral-400 font-light max-w-2xl mx-auto">
            Dedicated to delivering professional auto care directly to you
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-32 bg-white">
        <div className="container-custom">
          <div
            ref={storyObserver.ref}
            className={`grid lg:grid-cols-2 gap-16 items-center animate-fade-up ${storyObserver.isVisible ? 'visible' : ''}`}
          >
            {/* Image */}
            <div className="relative">
              <div className="absolute -inset-4 border border-accent-cyan/20"></div>
              {/* Mobile service van image */}
              <div
                className="relative aspect-[4/5] bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80')`,
                }}
              />
            </div>

            {/* Content */}
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-light text-neutral-900 mb-4">
                A Passion for Perfection
              </h2>
              <div className="h-px w-24 bg-accent-cyan my-8"></div>
              <div className="space-y-6 text-neutral-600 font-light leading-relaxed">
                <p>
                  Precision Auto Care started with a simple idea: why should getting your car detailed 
                  or a dent fixed require you to drive to a shop and wait for hours? In 2016, we set 
                  out to change that by bringing professional-grade auto care directly to our customers.
                </p>
                <p>
                  What began as a single mobile detailing van has grown into a trusted name in the 
                  Denver metro area. We\'ve invested in specialized training, professional-grade equipment, 
                  and eco-friendly products to deliver results that exceed expectations.
                </p>
                <p>
                  Today, we\'ve serviced over 5,000 vehicles and maintained a perfect 5.0 Google rating. 
                  But our mission remains the same: provide exceptional auto care with the convenience 
                  you deserve.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-32 bg-neutral-50">
        <div className="container-custom">
          <div
            ref={credObserver.ref}
            className={`text-center mb-20 animate-fade-up ${credObserver.isVisible ? 'visible' : ''}`}
          >
            <h2 className="text-4xl md:text-5xl font-display font-light text-neutral-900 mb-4">
              Credentials & Expertise
            </h2>
            <div className="h-px w-32 bg-accent-cyan mx-auto my-8"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {CREDENTIALS.map((cred, index) => {
              const Icon = cred.icon
              return (
                <div
                  key={index}
                  ref={(el) => setCredRef(index, el)}
                  data-item-id={index}
                  className={`text-center p-8 bg-white border border-neutral-200 animate-fade-up ${credVisible[index] ? 'visible' : ''}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="w-16 h-16 mx-auto mb-6 border border-accent-cyan/20 rounded-full flex items-center justify-center">
                    <Icon className="w-6 h-6 text-accent-cyan" />
                  </div>
                  <h3 className="text-lg font-medium mb-3 tracking-wide">{cred.title}</h3>
                  <p className="text-neutral-500 font-light text-sm leading-relaxed">{cred.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-32 bg-black text-white">
        <div className="container-custom">
          <div
            ref={valuesObserver.ref}
            className={`text-center mb-20 animate-fade-up ${valuesObserver.isVisible ? 'visible' : ''}`}
          >
            <h2 className="text-4xl md:text-5xl font-display font-light mb-4">
              Our Values
            </h2>
            <div className="h-px w-32 bg-accent-cyan mx-auto my-8"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {VALUES.map((value, index) => (
              <div
                key={index}
                ref={(el) => setValuesRef(index, el)}
                data-item-id={index}
                className={`p-8 border border-neutral-800 hover:border-accent-cyan/30 transition-colors duration-300 animate-fade-up ${valuesVisible[index] ? 'visible' : ''}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <h3 className="text-lg font-medium mb-3 text-accent-cyan tracking-wide">{value.title}</h3>
                <p className="text-neutral-400 font-light leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-32 bg-white">
        <div className="container-custom">
          <div
            ref={timelineObserver.ref}
            className={`text-center mb-20 animate-fade-up ${timelineObserver.isVisible ? 'visible' : ''}`}
          >
            <h2 className="text-4xl md:text-5xl font-display font-light text-neutral-900 mb-4">
              Our Journey
            </h2>
            <div className="h-px w-32 bg-accent-cyan mx-auto my-8"></div>
          </div>

          <div className="max-w-2xl mx-auto">
            {TIMELINE.map((item, index) => (
              <div key={index} className="flex gap-8 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-accent-cyan"></div>
                  {index < TIMELINE.length - 1 && (
                    <div className="w-px flex-1 bg-accent-cyan/20 mt-2"></div>
                  )}
                </div>
                <div className="pb-8">
                  <span className="text-accent-cyan font-medium text-sm uppercase tracking-wider">{item.year}</span>
                  <p className="text-neutral-600 font-light mt-1">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-neutral-900 text-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <Car className="w-8 h-8 text-accent-cyan mx-auto mb-3" />
              <div className="text-4xl font-display font-light text-white mb-1">5,000+</div>
              <div className="text-sm text-neutral-400">Vehicles Serviced</div>
            </div>
            <div className="text-center">
              <Star className="w-8 h-8 text-accent-cyan mx-auto mb-3" />
              <div className="text-4xl font-display font-light text-white mb-1">5.0</div>
              <div className="text-sm text-neutral-400">Google Rating</div>
            </div>
            <div className="text-center">
              <MapPin className="w-8 h-8 text-accent-cyan mx-auto mb-3" />
              <div className="text-4xl font-display font-light text-white mb-1">8+</div>
              <div className="text-sm text-neutral-400">Cities Served</div>
            </div>
            <div className="text-center">
              <Users className="w-8 h-8 text-accent-cyan mx-auto mb-3" />
              <div className="text-4xl font-display font-light text-white mb-1">98%</div>
              <div className="text-sm text-neutral-400">Repeat Customers</div>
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
            Experience the Precision Auto Care Difference
          </h2>
          <div className="h-px w-32 bg-accent-cyan mx-auto my-8"></div>
          <p className="text-xl text-neutral-300 font-light mb-10 max-w-2xl mx-auto">
            Ready to give your vehicle the care it deserves? Book your mobile auto service today 
            and discover why Denver trusts Precision Auto Care.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <BookingWidget id="about-cta-booking-widget" />
            <div className="text-center">
              <JobPortalWidget id="about-cta-portal-widget" displayMode="button" />
              <p className="text-neutral-500 text-xs mt-2 tracking-wider uppercase">Client Portal</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 text-neutral-400 mt-8">
            <span className="text-sm uppercase tracking-wider">or call directly</span>
            <a href="tel:+13035550199" className="text-accent-cyan text-lg font-light hover:text-white transition-colors">
              (303) 555-0199
            </a>
          </div>
        </div>
      </section>
    </>
  )
}