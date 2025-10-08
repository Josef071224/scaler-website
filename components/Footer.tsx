// components/Footer.tsx
import Link from "next/link"
import Image from "next/image"
import { FaLinkedin, FaInstagram, FaTwitter } from "react-icons/fa"

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/50 backdrop-blur-lg mt-24">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Logo + copyright */}
        <div className="flex items-center gap-3">
          <Image src="/icon.svg" alt="Scaler" width={28} height={28} priority />
          <span className="text-white/80 text-sm">
            © {new Date().getFullYear()} Scaler. All rights reserved.
          </span>
        </div>

        {/* Navigation (use Next.js <Link> for internal pages) */}
        <div className="flex items-center gap-6 text-white/70 text-sm">
          <Link href="/" className="hover:text-white transition">Home</Link>
          <Link href="/company" className="hover:text-white transition">Company</Link>
          <Link href="/solutions" className="hover:text-white transition">Solutions</Link>
          <Link href="/demo" className="hover:text-white transition">Book Demo</Link>
        </div>

        {/* Contact + Socials */}
        <div className="flex flex-col items-center md:items-end gap-3">
          <div className="text-white/60 text-sm">
            <a
              href="mailto:scaler730@gmail.com"
              className="hover:text-white transition"
            >
              scaler730@gmail.com
            </a>{" "}
            ·{" "}
            <a
              href="tel:+46735753955"
              className="hover:text-white transition"
            >
              +46 73 575 39 55
            </a>
          </div>

          <div className="flex gap-4 text-white/70">
            <a
              href="https://www.linkedin.com/in/scaler-scaler-b53614389/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={20} />
            </a>
            <a
              href="https://www.instagram.com/scaler.se/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
              aria-label="Instagram"
            >
              <FaInstagram size={20} />
            </a>
            <a
              href="https://x.com/scaler_nu"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
              aria-label="Twitter / X"
            >
              <FaTwitter size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
