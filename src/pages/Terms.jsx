import { Link } from 'react-router-dom'

export default function Terms() {
  return (
    <>
      <section className="relative py-32 bg-black overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-neutral-900 to-black" />
        <div className="relative z-10 container-custom text-center">
          <h1 className="text-5xl md:text-6xl font-display font-light text-white mb-6">
            Terms of <span className="text-accent-cyan">Service</span>
          </h1>
          <div className="h-px w-24 bg-accent-cyan mx-auto my-8" />
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container-custom max-w-3xl">
          <div className="prose prose-neutral prose-lg font-light leading-relaxed space-y-8">
            <p className="text-neutral-500 text-sm uppercase tracking-wider">
              Last updated: January 1, 2026
            </p>

            <div>
              <h2 className="text-2xl font-display font-light text-neutral-900 mb-4">Appointments & Scheduling</h2>
              <p className="text-neutral-600 font-light leading-relaxed">
                Appointments can be booked online, by phone, or through our booking portal. All appointments
                are confirmed via email or text message. Please ensure your vehicle is accessible at the 
                scheduled time and location.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display font-light text-neutral-900 mb-4">Service Location Requirements</h2>
              <p className="text-neutral-600 font-light leading-relaxed">
                We require a flat, level surface with adequate space around the vehicle for our mobile 
                service van. For detailing services, access to an electrical outlet is preferred but not 
                required (we carry generators). For services requiring water, we bring our own supply and 
                reclamation system.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display font-light text-neutral-900 mb-4">Cancellation Policy</h2>
              <p className="text-neutral-600 font-light leading-relaxed">
                We require at least 24 hours notice for cancellations or rescheduling. Late cancellations
                (less than 24 hours) may be subject to a $50 fee. No-shows will be charged 50% of the 
                scheduled service price. We understand emergencies happen and will work with you on a 
                case-by-case basis.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display font-light text-neutral-900 mb-4">Weather Conditions</h2>
              <p className="text-neutral-600 font-light leading-relaxed">
                Some services (particularly exterior detailing and ceramic coating) require dry conditions 
                and moderate temperatures. If weather prevents service completion, we will reschedule at 
                no additional charge. We monitor weather and will contact you if conditions may affect 
                your appointment.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display font-light text-neutral-900 mb-4">Payment</h2>
              <p className="text-neutral-600 font-light leading-relaxed">
                Payment is due at the completion of service. We accept all major credit cards, debit cards,
                and cash. For services over $500, a 50% deposit may be required to secure your appointment.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display font-light text-neutral-900 mb-4">Satisfaction Guarantee</h2>
              <p className="text-neutral-600 font-light leading-relaxed">
                We stand behind our work. If you are not satisfied with any service, contact us within 
                48 hours and we will make it right. This may include re-service at no charge or a partial 
                refund depending on the circumstances.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display font-light text-neutral-900 mb-4">PDR Limitations</h2>
              <p className="text-neutral-600 font-light leading-relaxed">
                Paintless Dent Removal has limitations based on dent location, depth, and paint condition. 
                We provide honest assessments and will recommend traditional body shop repair if PDR is not 
                suitable for your damage. Final results depend on the nature of the damage.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display font-light text-neutral-900 mb-4">Contact</h2>
              <p className="text-neutral-600 font-light leading-relaxed">
                Questions about these terms? Contact us at{' '}
                <a href="mailto:book@precisionautocare.com" className="text-accent-cyan hover:underline">
                  book@precisionautocare.com
                </a>{' '}
                or call{' '}
                <a href="tel:+13035550199" className="text-accent-cyan hover:underline">(303) 555-0199</a>.
              </p>
            </div>
          </div>

          <div className="mt-16 text-center">
            <Link
              to="/"
              className="text-accent-cyan text-sm uppercase tracking-wider hover:text-neutral-900 transition-colors"
            >
              &larr; Back to Home
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}