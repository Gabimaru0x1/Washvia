import { SiInstagram, SiTiktok } from "react-icons/si";

export const CONTACT_EMAIL = "hello@washvia.com";

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#why-washvia", label: "Why Us" },
  { href: "#contact", label: "Contact" },
];

export const CONTACT_DETAILS = {
  phone: "+2349026208508",
  whatsapp: "+2347041422913",
  socials: [
    {
      label: "Instagram",
      href: "https://www.instagram.com/",
      Icon: SiInstagram,
    },
    { label: "TikTok", href: "https://www.tiktok.com/", Icon: SiTiktok },
  ],
};

export function getWhatsAppHref() {
  return `https://wa.me/${CONTACT_DETAILS.whatsapp.replace(/\D/g, "")}`;
}