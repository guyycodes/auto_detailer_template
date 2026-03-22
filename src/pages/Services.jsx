import { Link } from 'react-router-dom'
import {
  Hammer, Sparkles, Shield, Droplets, Wind, Gauge,
  ArrowRight, Clock, DollarSign, CheckCircle,
  Car, Zap, ThumbsUp
} from 'lucide-react'
import { useIntersectionObserver, useStaggeredIntersection } from '../hooks/useIntersectionObserver'
import { BookingWidget, JobPortalWidget, EstimateWidget } from '../hooks/useWidgetfied'

const SERVICES = [
  {
    id: 'pdr',
    icon: Hammer,
    title: 'Paintless Dent Removal',
    tagline: 'Restore Without Repainting',
    description: 'Our PDR service uses specialized tools to carefully massage dents from behind the panel, preserving your factory paint finish. Perfect for hail damage, door dings, and minor dents. No fillers, no sanding, no repainting needed.',
    benefits: ['Factory paint preserved', 'No color matching issues', 'Faster than body shop', 'Cost-effective solution', 'Lifetime warranty'],
    durations: [
      { time: 'Small dent (1-2 hrs)', price: '$85-$150' },
      { time: 'Medium dent (2-4 hrs)', price: '$150-$300' },
      { time: 'Hail damage (per panel)', price: '$75-$125' },
    ],
    image: 'https://images.unsplash.com/photo-1632823471565-1ecdf5c6ee6e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'detailing',
    icon: Sparkles,
    title: 'Full Auto Detailing',
    tagline: 'Like-New Clean',
    description: 'Complete transformation of your vehicle\'s interior and exterior. Our multi-step process includes deep cleaning, clay bar treatment, machine polish, premium wax or sealant, and thorough interior shampoo and conditioning.',
    benefits: ['Deep interior cleaning', 'Paint decontamination', 'Swirl mark removal', 'Leather conditioning', 'UV protection'],
    durations: [
      { time: 'Interior Detail', price: '$199' },
      { time: 'Exterior Detail', price: '$249' },
      { time: 'Full Detail Package', price: '$399' },
    ],
    image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'ceramic',
    icon: Shield,
    title: 'Ceramic Coating',
    tagline: 'Ultimate Protection',
    description: 'Professional-grade ceramic coating creates a permanent or semi-permanent bond with your vehicle\'s paint, providing exceptional protection against UV rays, chemical stains, and environmental contaminants. Hydrophobic properties make washing easier too.',
    benefits: ['5-year protection', 'Hydrophobic finish', 'UV resistance', 'Chemical protection', 'Enhanced gloss'],
    durations: [
      { time: '1-Year Coating', price: '$699' },
      { time: '3-Year Coating', price: '$999' },
      { time: '5-Year Coating', price: '$1,499' },
    ],
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'paint-chip',
    icon: Droplets,
    title: 'Paint Chip Repair',
    tagline: 'Invisible Restoration',
    description: 'Precision touch-up for rock chips, minor scratches, and road rash. We use color-matched paint and professional techniques to blend repairs seamlessly with your existing finish, preventing rust and restoring appearance.',
    benefits: ['Color-matched paint', 'Prevents rust', 'Factory-matched finish', 'Quick turnaround', 'Affordable solution'],
    durations: [
      { time: 'Small area (1-5 chips)', price: '$65-$95' },
      { time: 'Medium area (6-15 chips)', price: '$95-$175' },
      { time: 'Large area (hood/roof)', price: '$175-$350' },
    ],
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'windshield',
    icon: Wind,
    title: 'Windshield Repair',
    tagline: 'Stop Chips Early',
    description: 'Quick and effective repair of rock chips and small cracks up to 6 inches. Our resin injection process restores structural integrity and prevents cracks from spreading, saving you the cost of a full windshield replacement.',
    benefits: ['Prevents crack spread', 'Restores clarity', 'Insurance approved', '30-min service', 'Lifetime warranty'],
    durations: [
      { time: 'Single chip', price: '$75' },
      { time: 'Multiple chips (2-3)', price: '$125' },
      { time: 'Crack repair (up to 6")', price: '$95' },
    ],
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'headlight',
    icon: Gauge,
    title: 'Headlight Restoration',
    tagline: 'Crystal Clear Visibility',
    description: 'Remove yellowing, oxidation, and haze from your headlights. Our multi-step restoration process includes wet sanding, polishing, and UV-protective sealant to restore clarity and improve nighttime visibility.',
    benefits: ['Improved visibility', 'UV protection', 'Safer night driving', 'Pass inspection', 'Enhances appearance'],
    durations: [
      { time: 'Single headlight', price: '$65' },
      { time: 'Both headlights', price: '$95' },
      { time: 'With sealant upgrade', price: '$125' },
    ],
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80',
  },
]

const PROCESS = [
  {
    step: '01',
    title: 'Free Assessment',
    description: 'Send us photos or we\'ll evaluate your vehicle on-site. We provide a detailed quote with transparent pricing and no hidden fees.',
  },
  {
    step: '02',
    title: 'Schedule Service',
    description: 'Book online or by phone. Choose a time and location that works for you — home, office, or anywhere in the Denver metro area.',
  },
  {
    step: '03',
    title: 'Professional Service',
    description: 'Our certified technician arrives fully equipped and completes the work to the highest standards. Quality check before we leave.',
  },
]

export default function Services() {
  const heroObserver = useIntersectionObserver({ threshold: 0.1 })
  const processObserver = useIntersectionObserver({ threshold: 0.1 })
  const ctaObserver = useIntersectionObserver({ threshold: 0.1 })
  const { visibleItems: serviceVisible, setItemRef: setServiceRef } = useStaggeredIntersection(SERVICES.length)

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
            What We Offer
          </span>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-light text-white mb-6">
            Our <span className="text-accent-cyan">Services</span>
          </h1>
          <div className="h-px w-24 bg-accent-cyan mx-auto my-8"></div>
          <p className="text-xl text-neutral-400 font-light max-w-2xl mx-auto">
            Professional mobile auto care services tailored to restore, protect, and enhance your vehicle
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32 bg-white">
        <div className="container-custom">
          <div className="space-y-16">
            {SERVICES.map((service, index) => {
              const Icon = service.icon
              const isEven = index % 2 === 0
              return (
                <div
                  key={service.id}
                  id={service.id}
                  ref={(el) => setServiceRef(index, el)}
                  data-item-id={index}
                  className={`grid lg:grid-cols-2 gap-12 items-center animate-fade-up ${serviceVisible[index] ? 'visible' : ''}`}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  {/* Image Side */}
                  <div className={`relative ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="aspect-[4/3] overflow-hidden rounded-lg">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  {/* Content Side */}
                  <div className={isEven ? 'lg:order-2' : 'lg:order-1'}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 border border-accent-cyan/30 rounded-full flex items-center justify-center">
                        <Icon className="w-4 h-4 text-accent-cyan" />
                      </div>
                      <span className="text-xs text-accent-cyan uppercase tracking-[0.2em]">{service.tagline}</span>
                    </div>

                    <h2 className="text-3xl md:text-4xl font-display font-light text-neutral-900 mb-4">
                      {service.title}
                    </h2>
                    <div className="h-px w-16 bg-accent-cyan mb-6"></div>
                    <p className="text-neutral-600 font-light leading-relaxed mb-6">
                      {service.description}
                    </p>

                    {/* Benefits */}
                    <div className="grid grid-cols-2 gap-3 mb-6">
                      {service.benefits.map((benefit, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-accent-cyan flex-shrink-0" />
                          <span className="text-sm text-neutral-600">{benefit}</span>
                        </div>
                      ))}
                    </div>

                    {/* Pricing */}
                    <div className="flex flex-wrap gap-4 mb-6">
                      {service.durations.map((d, i) => (
                        <div key={i} className="flex items-center gap-3 px-4 py-2 bg-neutral-50 border border-neutral-200 rounded">
                          <Clock className="w-4 h-4 text-neutral-400" />
                          <span className="text-sm text-neutral-600">{d.time}</span>
                          <span className="text-sm font-medium text-accent-cyan">{d.price}</span>
                        </div>
                      ))}
                    </div>

                    <BookingWidget id={`service-${service.id}-booking-widget`} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Instant Estimate Section */}
      <section className="py-20 bg-neutral-900 border-y border-neutral-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent-cyan/5 via-transparent to-transparent"></div>
        <div className="container-custom relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
              Get an Instant Estimate
            </h2>
            <p className="text-neutral-400 mb-8">
              Not sure about the cost? Use our estimator to get a quick ballpark figure.
            </p>
            <div className="bg-neutral-800/50 backdrop-blur-sm rounded-xl p-6 border border-neutral-700">
              <EstimateWidget id="services-estimate-widget" displayMode="inline" />
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-32 bg-neutral-50">
        <div className="container-custom">
          <div
            ref={processObserver.ref}
            className={`text-center mb-20 animate-fade-up ${processObserver.isVisible ? 'visible' : ''}`}
          >
            <h2 className="text-4xl md:text-5xl font-display font-light text-neutral-900 mb-4">
              How It Works
            </h2>
            <div className="h-px w-32 bg-accent-cyan mx-auto my-8"></div>
            <p className="text-xl text-neutral-600 font-light max-w-2xl mx-auto">
              Professional auto care made simple — we bring the shop to you
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {PROCESS.map((step, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl font-display font-light text-accent-cyan/30 mb-4">{step.step}</div>
                <h3 className="text-xl font-medium mb-3 tracking-wide">{step.title}</h3>
                <p className="text-neutral-500 font-light leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area Info */}
      <section className="py-24 bg-neutral-900 text-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <Car className="w-10 h-10 text-accent-cyan mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">Mobile Service</h3>
              <p className="text-neutral-400 text-sm">We come to your home, office, or anywhere in Denver metro</p>
            </div>
            <div className="text-center">
              <Zap className="w-10 h-10 text-accent-cyan mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">Fast Turnaround</h3>
              <p className="text-neutral-400 text-sm">Most services completed same day with quality results</p>
            </div>
            <div className="text-center">
              <Shield className="w-10 h-10 text-accent-cyan mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">Fully Insured</h3>
              <p className="text-neutral-400 text-sm">Complete coverage for your peace of mind</p>
            </div>
            <div className="text-center">
              <ThumbsUp className="w-10 h-10 text-accent-cyan mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">Satisfaction Guaranteed</h3>
              <p className="text-neutral-400 text-sm">Not happy? We'll make it right or your money back</p>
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
            Ready to Get Started?
          </h2>
          <div className="h-px w-32 bg-accent-cyan mx-auto my-8"></div>
          <p className="text-xl text-neutral-300 font-light mb-10 max-w-2xl mx-auto">
            Not sure which service is right for you? Contact us for a free assessment and personalized recommendation.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <BookingWidget id="services-cta-booking-widget" />
            <div className="text-center">
              <JobPortalWidget id="services-cta-portal-widget" displayMode="button" />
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