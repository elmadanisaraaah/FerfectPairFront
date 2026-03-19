import { Link } from 'react-router-dom'
import { Instagram, Phone, Mail, MapPin } from 'lucide-react'

const LINKS = {
    Shop: [
    { label: 'New Arrivals',   href: '/shop?newArrival=true' },
    { label: 'Women',          href: '/shop?category=heels' },
    { label: 'Men',            href: '/shop?category=sneakers-men' },
    { label: 'Children',       href: '/shop?category=girls' },
    { label: 'Sale',           href: '/shop?featured=true' },
  ],
  Help: [
    { label: 'How to Order',   href: '#' },
    { label: 'Shipping Info',  href: '#' },
    { label: 'Returns',        href: '#' },
    { label: 'Size Guide',     href: '#' },
    { label: 'Contact Us',     href: '#' },
  ],
  Company: [
    { label: 'About Perfect Pair',    href: '#' },
    { label: 'Our Story',      href: '#' },
    { label: 'Sustainability',  href: '#' },
    { label: 'Privacy Policy', href: '#' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-400">

      {/* Main footer */}
      <div className="page py-14">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">

          {/* Brand */}
          <div className="col-span-2">
            <Link
              to="/"
              style={{ fontFamily: 'Playfair Display, serif' }}
              className="text-2xl text-white tracking-[.06em] uppercase"
            >
              Perfect Pair
            </Link>
            <p className="mt-4 text-sm text-stone-500 max-w-xs leading-relaxed">
              Premium footwear for the whole family. Women, men and children's shoes crafted for style and comfort.
            </p>

            {/* Contact info */}
            <div className="mt-5 space-y-2">
              <a
                href="https://wa.me/212777461177"
                className="flex items-center gap-2 text-sm text-stone-500 hover:text-white transition-colors"
              >
                <Phone size={14} />
                +212 777 461 177
              </a>
              <a
                href="mailto:contact@perfectpair.ma"
                className="flex items-center gap-2 text-sm text-stone-500 hover:text-white transition-colors"
              >
                <Mail size={14} />
                jobwadii@gmail.com
              </a>
              <div className="flex items-center gap-2 text-sm text-stone-500">
                <MapPin size={14} />
                Maroc
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-3 mt-5">
              {[
                { Icon: Instagram, label: 'Instagram', href: '#' },
                
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 border border-stone-700 flex items-center justify-center text-stone-500 hover:text-white hover:border-stone-400 transition-colors"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {Object.entries(LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs uppercase tracking-widest text-stone-300 font-semibold mb-4">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.href}
                      className="text-sm text-stone-500 hover:text-white transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="border-t border-stone-800 mt-14 pt-10">
          <div className="flex flex-col md:flex-row justify-between gap-6 items-center">
            <div>
              <h4
                style={{ fontFamily: 'Playfair Display, serif' }}
                className="text-xl text-white mb-1"
              >
                Stay inspired
              </h4>
              <p className="text-sm text-stone-500">
                New arrivals, style guides and exclusive offers.
              </p>
            </div>
            <form
              className="flex w-full md:w-auto"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 md:w-64 px-4 py-3 bg-stone-900 border border-stone-700 text-sm text-white placeholder-stone-500 outline-none focus:border-stone-400"
              />
              <button className="px-5 py-3 bg-brand-600 text-white text-sm font-medium hover:bg-brand-700 transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-stone-900 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-stone-700">
          <p>© {new Date().getFullYear()} Perfect Pair. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Cash on Delivery</span>
            <span>•</span>
            <span>Delivery in Morocco</span>
            <span>•</span>
            <span>Free Returns</span>
          </div>
        </div>
      </div>

    </footer>
  )
}