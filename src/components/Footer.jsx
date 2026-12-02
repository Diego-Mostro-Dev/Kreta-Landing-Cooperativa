import "../assets/css/Footer.css";
import Instagram from "../assets/statics/instagram.webp";
import Linkedin from "../assets/statics/linkedin.webp";
import Youtube from "../assets/statics/youtube.webp";

const socialLinks = [
  {
    href: "https://www.linkedin.com/company/kreta-dm/",
    label: "Kreta en LinkedIn",
    icon: Linkedin,
    alt: "LinkedIn",
    className: "linkedin",
  },
  {
    href: "https://www.instagram.com/kreta_dm/",
    label: "Kreta en Instagram",
    icon: Instagram,
    alt: "Instagram",
    className: "instagram",
  },
  {
    href: "https://www.youtube.com/@kretamedia7930",
    label: "Kreta en YouTube",
    icon: Youtube,
    alt: "YouTube",
    className: "youtube",
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="social">
        {socialLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
          >
            <img
              src={link.icon}
              className={link.className}
              alt={link.alt}
              loading="lazy"
            />
          </a>
        ))}
      </div>
      <p className="copyright">
        © {new Date().getFullYear()} Kreta · Somos KRETA
      </p>
    </footer>
  );
}
