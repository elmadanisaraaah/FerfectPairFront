import { useState, useEffect } from 'react'
import { X, Tag } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function WelcomePopup() {
  const [show, setShow] = useState(false)
  const [visible, setVisible] = useState(false)

useEffect(() => {
  const seen = localStorage.getItem('pp_welcome_seen')
  if (!seen) {
    const timer = setTimeout(() => {
      setShow(true)
      setTimeout(() => setVisible(true), 50)
    }, 1500)
    return () => clearTimeout(timer)
  }
}, [])

const handleClose = () => {
  localStorage.setItem('pp_welcome_seen', '1')
  setVisible(false)
  setTimeout(() => setShow(false), 400)
}

  if (!show) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[200]"
        style={{
          background: 'rgba(0,0,0,0.65)',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.4s ease',
        }}
        onClick={handleClose}
      />

      {/* Popup */}
      <div
        className="fixed inset-0 z-[201] flex items-center justify-center p-4"
        style={{ pointerEvents: visible ? 'auto' : 'none' }}
      >
        <div
          style={{
            opacity:    visible ? 1 : 0,
            transform:  visible ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.95)',
            transition: 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="bg-white w-full max-w-sm shadow-2xl overflow-hidden"
        >
          {/* Top image */}
          <div className="relative h-44 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&q=80"
              alt="Perfect Pair"
              className="w-full h-full object-cover"
              style={{ transform: visible ? 'scale(1)' : 'scale(1.1)', transition: 'transform 0.6s ease' }}
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.6), rgba(0,0,0,0.1))' }} />

            {/* Close */}
            <button
              onClick={handleClose}
              className="absolute top-3 right-3 w-8 h-8 bg-white/20 hover:bg-white/40 flex items-center justify-center text-white transition-colors"
            >
              <X size={15} />
            </button>

            {/* Badge */}
            <div className="absolute bottom-4 left-0 right-0 text-center">
              <span className="inline-block bg-white text-stone-900 text-xs font-bold uppercase tracking-widest px-4 py-1.5">
                New Visitors Offer
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 text-center">

            <h2
              style={{ fontFamily: 'Playfair Display, serif' }}
              className="text-2xl font-normal text-stone-900 mb-2"
            >
              Welcome to Perfect Pair
            </h2>

            <p className="text-stone-500 text-sm mb-5">
              Enjoy <strong className="text-stone-900">20% off</strong> your first order of premium footwear for the whole family.
            </p>

            {/* Code box */}
            <div
              className="flex items-center justify-center gap-3 mb-5 py-3 px-4"
              style={{ background: '#f5f5f0', border: '1.5px dashed #d4d0c4' }}
            >
              <Tag size={14} className="text-stone-400" />
              <div>
                <p className="text-[10px] uppercase tracking-widest text-stone-400 leading-none mb-1">
                  Use code at checkout
                </p>
                <p className="text-lg font-mono font-bold text-stone-900 tracking-widest leading-none">
                  PAIR20
                </p>
              </div>
            </div>

            {/* CTA */}
            <Link
              to="/shop"
              onClick={handleClose}
              className="btn btn-primary w-full mb-3"
            >
              Shop Now — 20% Off
            </Link>

            <button
              onClick={handleClose}
              className="text-xs text-stone-400 hover:text-stone-600 transition-colors"
            >
              No thanks, I'll pay full price
            </button>

          </div>
        </div>
      </div>
    </>
  )
}