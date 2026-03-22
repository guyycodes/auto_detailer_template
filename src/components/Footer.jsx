import { Link } from 'react-router-dom'
import {
  Phone, Mail, MapPin, Clock,
  Facebook, Instagram, Youtube,
  Wrench, Shield
} from 'lucide-react'
import { BookingWidget, JobPortalWidget } from '../hooks/useWidgetfied'

const CONTENT = {
  brand: {
    name: 'Precision Auto Care',
    tagline: 'Mobile Auto Detailing & PDR',
    description: 'Denver\'s premier mobile auto detailing and paintless dent removal service. We come to you for professional PDR, ceramic coating, paint chip repair, and windshield repair.',
  },
  quickLinks: [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ],
  services: [
    { name: 'Paintless Dent Removal', href: '/services#pdr' },
    { name: 'Full Auto Detailing', href: '/services#detailing' },
    { name: 'Ceramic Coating', href: '/services#ceramic' },
    { name: 'Paint Chip Repair', href: '/services#paint-chip' },
    { name: 'Windshield Repair', href: '/services#windshield' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
  ],
  social: [
    { name: 'Facebook', icon: Facebook, href: 'https://facebook.com/precisionautocare', color: 'hover:text-blue-500' },
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/precisionautocare', color: 'hover:text-pink-500' },
    { name: 'YouTube', icon: Youtube, href: 'https://youtube.com/@precisionautocare', color: 'hover:text-red-500' },
  ],
  contact: {
    phone: { label: 'Phone', value: '(303) 555-0199', href: 'tel:+13035550199' },
    email: { label: 'Email', value: 'book@precisionautocare.com', href: 'mailto:book@precisionautocare.com' },
    hours: { label: 'Hours', value: 'Mon–Fri: 8AM–6PM\nSat: 9AM–4PM' },
    address: { label: 'Service Area', value: 'Denver Metro Area\nMobile Service — We Come to You' },
  },
  map: {
    title: 'Service Area',
    embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d196237.06774314784!2d-105.21490146204107!3d39.727213186063246!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x876b80aa231f17cf%3A0x118ef4f8278a36d6!2sDenver%2C%20CO!5e0!3m2!1sen!2sus!4v1702830000000!5m2!1sen!2sus',
    directionsUrl: 'https://www.google.com/maps/place/Denver,+CO',
    address: 'Denver Metro Area',
    serviceCoverage: {
      title: 'We Serve',
      areas: ['Denver', 'Aurora', 'Lakewood', 'Thornton', 'Westminster', 'Arvada', 'Parker', 'Littleton'],
    },
  },
}

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-neutral-900 text-white">
      {/* Newsletter Section */}
      <div className="bg-accent-cyan/90">
        <div className="container-custom py-12">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            <div>
              <h3 className="text-2xl font-display font-semibold text-black mb-2">Stay Updated</h3>
              <p className="text-black/70">Service tips, special offers, and availability updates</p>
            </div>
            <form className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="px-6 py-3 rounded-lg text-neutral-900 flex-1 lg:w-80 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button type="submit" className="btn-dark">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container-custom py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info + Map */}
          <div className="space-y-4">
            <div>
              <div className="flex flex-col">
                <span className="text-xl font-display font-bold text-white">{CONTENT.brand.name}</span>
                <span className="text-xs uppercase tracking-[0.2em] text-accent-cyan font-semibold">{CONTENT.brand.tagline}</span>
              </div>
              <p className="text-gray-400 text-sm mt-3">{CONTENT.brand.description}</p>
              <div className="flex gap-3 mt-4">
                {CONTENT.social.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className={`p-2 rounded-lg bg-gray-800 text-gray-400 transition-colors hover:bg-gray-700 ${social.color}`}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Map */}
            <div className="mt-6">
              <h3 className="font-semibold text-sm mb-2">{CONTENT.map.title}</h3>
              <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_.75fr] gap-3">
                <div>
                  <div className="rounded-lg overflow-hidden shadow-lg bg-gray-800 border border-gray-700">
                    <iframe
                      src={CONTENT.map.embedUrl}
                      width="100%"
                      height="120"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Precision Auto Care Service Area"
                      className="w-full"
                    ></iframe>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    <a
                      href={CONTENT.map.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-accent-cyan transition-colors"
                    >
                      {CONTENT.map.address}
                    </a>
                  </p>
                </div>
                <div className="text-xs">
                  <p className="font-semibold text-gray-300 mb-1">{CONTENT.map.serviceCoverage.title}</p>
                  <div className="space-y-0.5">
                    {CONTENT.map.serviceCoverage.areas.slice(0, 6).map((area) => (
                      <div key={area} className="flex items-center gap-1">
                        <span className="text-accent-cyan">✓</span>
                        <span className="text-gray-400">{area}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-3">
              {CONTENT.services.map((service) => (
                <li key={service.name}>
                  <Link
                    to={service.href}
                    onClick={scrollToTop}
                    className="text-gray-400 hover:text-accent-cyan transition-colors text-sm"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {CONTENT.quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    onClick={scrollToTop}
                    className="text-gray-400 hover:text-accent-cyan transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              {CONTENT.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    onClick={scrollToTop}
                    className="text-gray-400 hover:text-accent-cyan transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm">
                <Phone className="w-4 h-4 text-accent-cyan mt-0.5" />
                <div>
                  <p className="text-gray-400">{CONTENT.contact.phone.label}</p>
                  <a href={CONTENT.contact.phone.href} className="text-white hover:text-accent-cyan transition-colors">
                    {CONTENT.contact.phone.value}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <Mail className="w-4 h-4 text-accent-cyan mt-0.5" />
                <div>
                  <p className="text-gray-400">{CONTENT.contact.email.label}</p>
                  <a href={CONTENT.contact.email.href} className="text-white hover:text-accent-cyan transition-colors">
                    {CONTENT.contact.email.value}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <Clock className="w-4 h-4 text-accent-cyan mt-0.5" />
                <div>
                  <p className="text-gray-400">{CONTENT.contact.hours.label}</p>
                  <p className="text-white whitespace-pre-line">{CONTENT.contact.hours.value}</p>
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="w-4 h-4 text-accent-cyan mt-0.5" />
                <div>
                  <p className="text-gray-400">{CONTENT.contact.address.label}</p>
                  <p className="text-white whitespace-pre-line">{CONTENT.contact.address.value}</p>
                </div>
              </li>
            </ul>

            {/* Widgets */}
            <div className="mt-6 space-y-3">
              <BookingWidget
                id="footer-booking-widget"
                className="w-full"
              />
              <div className="text-center">
                <JobPortalWidget
                  id="footer-portal-widget"
                  className="w-full"
                />
                <p className="text-gray-500 text-[10px] tracking-wider uppercase mt-1">Client Portal</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              &copy; {currentYear} Precision Auto Care. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <Link
                to="/admin"
                className="flex items-center gap-1.5 text-gray-600 hover:text-gray-400 transition-colors text-xs"
              >
                <Shield className="w-3 h-3" />
                Admin
              </Link>
              <p className="text-gray-400 text-sm flex items-center gap-1">
                Made with <Wrench className="w-3 h-3 text-accent-cyan" /> by{' '}
                <span className="text-accent-cyan">Precision Auto Care</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}