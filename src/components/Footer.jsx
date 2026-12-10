import { FaReact } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { FaPhoneAlt } from "react-icons/fa";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
];
const Footer = () => {
  return (
    <>
      <section id="footer" className="w-full  py-2 mt-20  bg-slate-950">
        <div className="max-w-6xl mx-auto px-4  ">
          <div className="grid grid-cols-1">
            <div>
              <h3 className="font-bold mb-2">Quick Links</h3>
              <ul>
                {footerLinks.map((footerLinks) => (
                  <li>
                    <a
                      href={footerLinks.href}
                      key={footerLinks.label}
                      className="footer-links inline-block transition-all duration-200 hover:translate-x-1 hover:text-green-400 focus-visible:translate-x-1 focus-visible:text-green-400 focus-visible:underline"
                    >
                      {footerLinks.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6">
              <h3 className="font-bold">Contacts</h3>
              <div className="flex gap-4 mt-2">
                <FaPhoneAlt />
                <div>
                  <p className="footer-links">076 6218578</p>
                  <p className="footer-links">071 5436047</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 mt-6">
            <p className="footer-links text-green-400">Made with</p>
            <FaReact size={30} />
            <RiTailwindCssFill size={30} />
          </div>
          <div>
            <p className="footer-links pt-8 text-center">
              © {new Date().getFullYear()} PLC Technologies. All rights
              reserved.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
export default Footer;
