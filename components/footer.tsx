"use client"

import Link from "next/link"
import { Poppins } from "next/font/google"
import { CalendarCheck, Phone } from "lucide-react"
import { useEffect, useState } from "react"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
})

export default function Footer() {
  return (
  
    <footer
      className={`${poppins.className} relative overflow-hidden bg-gray-900 text-white py-10`}  
    >
      
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className={`${poppins.className} text-2xl font-serif font-black text-[#0074BD] mb-4`}  >ZIBO FINANCES</h3>
              <p className="text-gray-400 font-sans mb-4">
                Solutions financières, éducation financière et accompagnement pour un impact économique durable.
              </p>
              <div className="text-sm text-gray-400 font-sans">
                <p>SEBI Registered Investment Advisor</p>
                <p>Registration No: INA000012345</p>
              </div>
            </div>
            <div>
              <h4 className={`${poppins.className} text-lg font-serif mb-4`}>Plateforme</h4>
              <ul className="space-y-2 text-gray-400 font-sans">
                <li>
                  <Link href="/services/portfolio-management" className="hover:text-[#0074BD] transition-colors">
                    Portfolio Management
                  </Link>
                </li>
                <li>
                  <Link href="/services/wealth-planning" className="hover:text-[#0074BD] transition-colors">
                    Wealth Planning
                  </Link>
                </li>
                <li>
                  <Link href="/services/risk-assessment" className="hover:text-[#0074BD] transition-colors">
                    Risk Assessment
                  </Link>
                </li>
                <li>
                  <Link href="/services/tax-optimization" className="hover:text-[#0074BD] transition-colors">
                    Tax Optimization
                  </Link>
                </li>
              </ul>
            </div>
            <div>
            <h4 className={`${poppins.className} text-lg font-serif mb-4`}>Institution</h4>
              <ul className="space-y-2 text-gray-400 font-sans">
                <li>
                  <Link href="/about" className="hover:text-[#0074BD] transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/about#team" className="hover:text-[#0074BD] transition-colors">
                    Our Team
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#0074BD] transition-colors">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#0074BD] transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
            <h4 className={`${poppins.className} text-lg font-serif mb-4`}>Contact</h4>
              <div className="space-y-2 text-gray-400 font-sans">
                <p>📧 zibo@finances.com</p>
                <p>📞 +229222222222</p>
                <p>📍 Bénin, Abomey-calavi</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400 font-sans">
              © 2026 ZIBO FINANCES - Tous droits réservés.
            </p>
          </div>
        </div>*
        {/* Filigrane géant en bas */}
        <div
            aria-hidden="true"
            className="pointer-events-none select-none text-center font-extrabold tracking-tight text-white/[0.08] text-6xl sm:text-8xl lg:text-[130px] leading-none mt-4 whitespace-nowrap"
        >
            ZIBO FINANCES
        </div>
        {/* Boutons flottants en bas à droite */}
      <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-2.5">
        <Link
          href="/consultation"
          className="inline-flex items-center gap-2 rounded-full bg-[#0074BD] px-4 py-2.5 text-sm font-semibold text-white shadow-lg hover:bg-[#0074BD]"
        >
          <CalendarCheck className="h-4 w-4" />
          <span>Prendre rendez-vous</span>
        </Link>

        <a
          href="tel:+22900000000"
          className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#0074BD] shadow-md hover:bg-slate-100"
        >
          <Phone className="h-4 w-4" />
          <span>Nous appeler</span>
        </a>
      </div>
    </footer>
  )
}