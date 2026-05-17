import { gsap } from "gsap";
import GithubLogo from "../assets/images/logo/Logo_Github.png";
import LinkedinLogo from "../assets/images/logo/Logo_Linkedin.png";
import WhatsAppLogo from "../assets/images/logo/Logo_WhatsApp.png";

const links = [
  { label: "GitHub", href: "https://github.com/urpigu", icon: GithubLogo },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/anak-agung-ngurah-sadhu-gunawan/",
    icon: LinkedinLogo,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/message/3IRDA25CMNQRF1",
    icon: WhatsAppLogo,
  },
];

export default function Footer() {
  return (
    <footer
      className="relative py-24 mt-12 overflow-hidden flex justify-center items-center rounded-t-[3rem] border-t border-white/5"
      style={{ background: "#0a0a0a" }}
    >
      <div className="flex items-center gap-12 md:gap-24">
        {links.map(({ label, href, icon }, index) => (
          <a
            key={label}
            id={`footer-icon-${index}`}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            onMouseEnter={() =>
              gsap.to(`#footer-icon-${index}`, {
                scale: 1.15,
                rotation: 6,
                duration: 0.3,
                ease: "back.out(2)",
              })
            }
            onMouseLeave={() =>
              gsap.to(`#footer-icon-${index}`, {
                scale: 1,
                rotation: 0,
                duration: 0.3,
                ease: "power2.out",
              })
            }
            className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/30 transition-colors"
            title={label}
          >
            <img
              src={icon}
              alt={label}
              className="w-8 h-8 md:w-10 md:h-10 object-contain opacity-80"
            />
          </a>
        ))}
      </div>
    </footer>
  );
}
