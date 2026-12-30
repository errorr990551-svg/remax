import { Facebook, Twitter, Linkedin, Instagram, Phone, Mail, MapPin, ChevronRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import LogoImg from "../../images/REMAX_FORGE_AND_FITTINGS-01.webp";
import { useProductMenu } from '../../context/ProductMenuContext.jsx';
import { productData } from '../../data/productsData.js';
import { useQuotePopup } from '../../context/QuotePopupContext.jsx';
import { getContactDetails } from '../../data/contactDetails.js';

const Footer = () => {
  const { openProductMenu } = useProductMenu();
  const { isUnlocked, openContactPopup, openCallbackPopup } = useQuotePopup();
  // Site rule: contact details only after the quote/contact form has been submitted
  const contact = isUnlocked ? getContactDetails() : null;
  return (
    <footer className="bg-[#0F172A] text-white pt-20 pb-28 lg:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Section: Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Logo & About */}
          <div className="space-y-6">
            {/* Logo Space */}
            <div className="flex items-center gap-3">
              <div className="bg-white px-4 py-3 rounded-xl shadow-md inline-flex items-center gap-2">
                <img loading="lazy" decoding="async" 
                  src={LogoImg}
                  alt="Remax Logo"
                  width="400"
                  height="400"
                  className="h-12 md:h-14 w-auto object-contain"
                />
                <div className="flex flex-col">
                  <span className="font-bold text-xl tracking-wider uppercase leading-none text-[#0F172A]">
                    REMAX
                  </span>
                  <span className="text-[10px] tracking-[0.2em] font-medium uppercase leading-none mt-1 text-[#D71920]">
                    Forge AND Fittings
                  </span>
                </div>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Leading manufacturer and exporter of high-quality forged fittings, flanges, and industrial components. Committed to precision, durability, and global standards.
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-4">
              {[
                { label: "Remax Forge on Facebook", icon: <Facebook size={20} />, link: "https://www.facebook.com/remaxforgefittings" },
                { label: "Remax Forge on LinkedIn", icon: <Linkedin size={20} />, link: "https://www.linkedin.com/company/remax-forge-fittings/" },
                { label: "Remax Forge on Instagram", icon: <Instagram size={20} />, link: "https://www.instagram.com/remax_forge/" }
              ].map((item, index) => (
                <a 
                  key={index}
                  href={item.link} 
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#D71920] hover:text-white transition-all duration-300 text-slate-400"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-[#D71920] rounded"></span>
            </h3>
            <ul className="space-y-1">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about-us/' },
                { name: 'Quality Policy', path: '/quality/' },
                { name: 'Tech Info', path: '/tech-info/dimension-chart/' },
                { name: 'Certificates', path: '/certification/' },
                { name: 'Careers', path: '/career/' },
                { name: 'Blogs', path: '/blogs/' },
                { name: 'Where We Export', path: '/export/' },
                { name: 'Areas We Supply', path: '/market-area/' },
                { name: 'Contact Us', path: '/contact/' }
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className="text-slate-400 hover:text-[#D71920] hover:pl-2 transition-all duration-300 flex items-center gap-2 text-sm py-1.5">
                    <ChevronRight size={14} className="text-[#D71920]" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Products */}
          <div>
            <h3 className="text-xl font-bold mb-6 relative inline-block">
              Our Products
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-[#D71920] rounded"></span>
            </h3>
            <ul className="space-y-1">
              {productData.map((item, index) => {
                const getCategoryLink = (category) => {
                  if (category === "Flanges") return "/products/flanges/";
                  if (category === "Buttweld Fittings") return "/products/buttweld-fittings/";
                  if (category === "Socket Weld Fittings") return "/products/socket-weld-fittings/";
                  if (category === "Forged Fittings") return "/products/forged-fittings/";
                  if (category === "Pipes & Plates") return "/products/pipes/alloy-steel-pipes/";
                  return "/";
                };
                return (
                  <li key={item.category}>
                    <Link 
                      to={getCategoryLink(item.category)}
                      onClick={() => openProductMenu(index)}
                      className="text-slate-400 hover:text-[#D71920] hover:pl-2 transition-all duration-300 flex items-center gap-2 text-sm py-1.5 text-left w-full group"
                    >
                      <ChevronRight size={14} className="text-[#D71920] group-hover:translate-x-1 transition-transform" />
                      {item.category}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 4: Contact Us (Personal Details from Image) */}
          <div>
            <h3 className="text-xl font-bold mb-6 relative inline-block">
              Contact Us
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-[#D71920] rounded"></span>
            </h3>
            <ul className="space-y-5">
              <li className="flex items-start gap-4">
                <div className="mt-1 bg-[#D71920] p-2 rounded-full shrink-0">
                  <MapPin size={16} className="text-white" />
                </div>
                <div className="text-slate-400 text-sm leading-relaxed">
                  <span className="block text-white font-semibold mb-1">Head Office:</span>
                  135, New Madhav Baug, C.P. Tank Road,<br />
                  Bhuleshwar, Mumbai - 400004, Maharashtra, India.
                </div>
              </li>
              <li className="pt-2">
                <button
                  onClick={openCallbackPopup}
                  className="w-full py-3 px-4 bg-[#D71920] hover:bg-red-700 text-white font-bold rounded-xl transition-all text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Phone size={14} /> Request Callback
                </button>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-1 bg-[#D71920] p-2 rounded-full shrink-0">
                  <Mail size={16} className="text-white" />
                </div>
                <div className="text-slate-400 text-sm">
                  <span className="block text-white font-semibold mb-1">Email Us:</span>
                  {!contact ? (
                    <button
                      type="button"
                      onClick={openContactPopup}
                      className="mt-1 py-2.5 px-4 bg-[#D71920] hover:bg-red-700 text-white text-xs font-bold rounded transition-colors uppercase tracking-wider shadow-sm cursor-pointer"
                    >
                      Show Email Details
                    </button>
                  ) : (
                    <a href={contact.emailHref} className="hover:text-white transition-colors block">{contact.email}</a>
                  )}
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Popular Industry & Technical Guides */}
        <div className="border-t border-slate-800 pt-8 mt-8">
          <div className="text-xs text-slate-400 font-semibold mb-3 uppercase tracking-wider">
            Popular Technical & Supply Guides:
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-400">
            <Link to="/blogs/butt-weld-fittings-guide/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">Butt-Weld Fittings Guide</Link>
            <span className="text-slate-700">•</span>
            <Link to="/blogs/pipe-flanges-guide/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">Pipe Flanges Guide</Link>
            <span className="text-slate-700">•</span>
            <Link to="/oil-gas-pipe-fittings/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">Oil & Gas Pipe Fittings & Flanges</Link>
            <span className="text-slate-700">•</span>
            <Link to="/blogs/oil-and-gas-pipe-fittings-guide/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">Oil & Gas Fittings Guide</Link>
            <span className="text-slate-700">•</span>
            <Link to="/about/iso-9001-certified-flange-manufacturer/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">ISO 9001 Certified Flanges</Link>
            <span className="text-slate-700">•</span>
            <Link to="/products/flanges/socket-weld-flange/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">Socket Weld Flange</Link>
            <span className="text-slate-700">•</span>
            <Link to="/products/flanges/spectacle-blind-flange/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">Spectacle Blind Flange</Link>
            <span className="text-slate-700">•</span>
            <Link to="/product-details/hardox-plate/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">Hardox Plate</Link>
            <span className="text-slate-700">•</span>
            <Link to="/tech-info/chemical-composition/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">Chemical Composition</Link>
            <span className="text-slate-700">•</span>
            <Link to="/tech-info/pipe-dimensions/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">Pipe Dimensions Guide</Link>
            <span className="text-slate-700">•</span>
            <Link to="/tech-info/flange-dimension-finder/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">Flange Dimension Finder</Link>
            <span className="text-slate-700">•</span>
            <Link to="/tech-info/flange-pressure-temperature-rating/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">Flange Pressure-Temperature Rating</Link>
            <span className="text-slate-700">•</span>
            <Link to="/tech-info/flange-bolt-gasket-chart/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">Flange Bolt and Gasket Chart</Link>
            <span className="text-slate-700">•</span>
            <Link to="/tech-info/flange-compatibility-checker/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">Flange Compatibility Checker</Link>
            <span className="text-slate-700">•</span>
            <Link to="/tech-info/flange-material-selector/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">Flange Material Selector</Link>
            <span className="text-slate-700">•</span>
            <Link to="/pipe-fittings-manufacturer-india/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">Pipe Fittings Manufacturer India</Link>
            <span className="text-slate-700">•</span>
            <Link to="/export/uae/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">Export to UAE</Link>
            <span className="text-slate-700">•</span>
            <Link to="/export/usa/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">Export to USA</Link>
          </div>
        </div>

        {/* Key Industrial Supply Locations */}
        <div className="border-t border-slate-800/60 pt-6 mt-6">
          <div className="text-xs text-slate-400 font-semibold mb-3 uppercase tracking-wider">
            Key Industrial Supply Locations in India:
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-400">
            <Link to="/durgapur/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">Durgapur</Link>
            <span className="text-slate-700">•</span>
            <Link to="/bilaspur/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">Bilaspur</Link>
            <span className="text-slate-700">•</span>
            <Link to="/kollam/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">Kollam</Link>
            <span className="text-slate-700">•</span>
            <Link to="/haridwar/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">Haridwar</Link>
            <span className="text-slate-700">•</span>
            <Link to="/gangtok/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">Gangtok</Link>
            <span className="text-slate-700">•</span>
            <Link to="/tuensang/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">Tuensang</Link>
            <span className="text-slate-700">•</span>
            <Link to="/darbhanga/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">Darbhanga</Link>
            <span className="text-slate-700">•</span>
            <Link to="/ujjain/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">Ujjain</Link>
            <span className="text-slate-700">•</span>
            <Link to="/mumbai/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">Mumbai Works</Link>
            <span className="text-slate-700">•</span>
            <Link to="/kolkata/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">Kolkata</Link>
            <span className="text-slate-700">•</span>
            <Link to="/visakhapatnam/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">Visakhapatnam</Link>
            <span className="text-slate-700">•</span>
            <Link to="/chennai/" className="inline-block py-1.5 hover:text-[#D71920] transition-colors">Chennai</Link>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 pt-8 mt-8 flex flex-col items-center gap-4">
          <p className="text-slate-400 text-sm text-center">
            © {new Date().getFullYear()} <span className="text-white font-bold">Remax Forge AND Fittings</span> All Rights Reserved.
          </p>
          <p className="flex flex-wrap items-center justify-center gap-x-4 text-sm text-slate-400">
            <Link to="/terms/" className="inline-block py-1.5 hover:text-white">Terms of Use</Link>
            <Link to="/privacy-policy/" className="inline-block py-1.5 hover:text-white">Privacy Policy</Link>
          </p>
          
          <div className="pt-2">
            <a 
              href="https://errorr.in" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex flex-wrap items-center justify-center gap-2 px-6 py-2.5 rounded-full border border-slate-800 bg-slate-900/90 hover:bg-slate-900 hover:border-[#D71920]/60 hover:shadow-lg hover:shadow-red-950/30 transition-all duration-300 text-xs sm:text-sm text-slate-300 hover:text-white shadow-md group"
            >
              <span>Designed and Promoted by</span>
              <span className="text-[#f87171] font-bold tracking-wide group-hover:underline">errorr.in</span>
              <span className="hidden sm:inline text-slate-600">•</span>
              <span className="text-slate-400 group-hover:text-slate-200 transition-colors">Best Digital Marketing Company in India</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;