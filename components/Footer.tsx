import { ArrowUp, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="page-x bg-primary pb-8 pt-20 text-[#EDE9E0] dark:bg-[#0f1114]">
      <div className="mx-auto w-full max-w-wrap">
        <div className="mb-14 grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-12 md:grid-cols-4">
          <div>
            <div className="mb-3.5 font-display text-2xl text-white">Lumière</div>
            <p className="max-w-[280px] text-sm leading-relaxed text-[#B9B4A8]">
              A luxury skincare studio combining science-backed treatments with personalised,
              unhurried care.
            </p>
            <div className="mt-4.5 flex gap-2.5">
              <a href="#" className="flex h-8.5 w-8.5 items-center justify-center rounded-full border border-[#454C58]" aria-label="Instagram">
                <Instagram size={14} />
              </a>
              <a href="#" className="flex h-8.5 w-8.5 items-center justify-center rounded-full border border-[#454C58]" aria-label="Facebook">
                <Facebook size={14} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-[13px] font-semibold uppercase tracking-wide text-white">Studio</h4>
            <ul className="grid gap-3 text-sm text-[#CFCABE]">
              <li><a href="#treatments" className="hover:text-gold">Treatments</a></li>
              <li><a href="#gallery" className="hover:text-gold">Gallery</a></li>
              <li><a href="#experts" className="hover:text-gold">Experts</a></li>
              <li><a href="#membership" className="hover:text-gold">Membership</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-[13px] font-semibold uppercase tracking-wide text-white">Contact</h4>
            <ul className="grid gap-3 text-sm text-[#CFCABE]">
              <li><a href="tel:+39XXXXXXXXX" className="hover:text-gold">+39 XXX XXX XXXX</a></li>
              <li><a href="mailto:info@lumiereskinstudio.com" className="hover:text-gold">info@lumiereskinstudio.com</a></li>
              <li><a href="#contact" className="hover:text-gold">Via della Bellezza 14, Milan</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-[13px] font-semibold uppercase tracking-wide text-white">Newsletter</h4>
            <p className="text-sm leading-relaxed text-[#B9B4A8]">Skin tips and studio updates, monthly.</p>
            <div className="mt-3 flex border-b border-[#454C58] pb-2.5">
              <input placeholder="Your email" className="flex-1 bg-transparent text-sm text-white placeholder:text-[#8B8779] focus:outline-none" />
              <button className="text-[13px] uppercase tracking-wide text-gold">Join</button>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3.5 border-t border-[#363c46] pt-6 text-[12.5px] text-[#8B8779]">
          <span>&copy; 2026 Lumière Skin Studio. All rights reserved.</span>
          <a
            href="#top"
            className="flex h-9.5 w-9.5 items-center justify-center rounded-full border border-[#454C58] text-[#EDE9E0]"
            aria-label="Back to top"
          >
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
