import { Link } from "react-router-dom";
import appingLogo from "@/assets/apping-logo.png";

const Footer = () => <footer className="bg-[#312f58] text-white/60">
  <div className="container py-12">
    <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
      <div className="lg:col-span-2"><Link to="/" className="mb-5 flex items-center gap-2.5 text-white"><img src={appingLogo} alt="Apping Technology" className="h-9 brightness-0 invert"/><span className="text-lg font-bold">Apping Technology</span></Link><p className="max-w-sm text-sm leading-7">AI products and expert services that help businesses find customers, create better content, and build stronger relationships.</p></div>
      <div><h4 className="mb-4 text-xs tracking-widest text-white">PRODUCTS</h4>{[['Hunter','/#hunter'],['Compass','/#compass'],['Closer','/#closer'],['Apping HRM','/apping-hrm']].map(([t,h])=><Link className="mb-3 block text-sm hover:text-white" key={t} to={h}>{t}</Link>)}</div>
      <div><h4 className="mb-4 text-xs tracking-widest text-white">COMPANY</h4>{[['About Us','/about'],['Blog','/blog'],['Careers','/careers'],['Contact','/contact']].map(([t,h])=><Link className="mb-3 block text-sm hover:text-white" key={t} to={h}>{t}</Link>)}</div>
      <div><h4 className="mb-4 text-xs tracking-widest text-white">CONTACT</h4><a className="mb-3 block text-sm hover:text-white" href="mailto:info@appingtechnology.com">info@appingtechnology.com</a><a className="mb-3 block text-sm hover:text-white" href="tel:+601169895233">MY: +60 1-1698 95233</a><a className="block text-sm hover:text-white" href="tel:+85298186843">HK: +852 9818 6843</a></div>
    </div>
    <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs sm:flex-row"><span>© {new Date().getFullYear()} Apping Technology. All rights reserved.</span><Link to="/legal" className="hover:text-white">Legal</Link></div>
  </div>
</footer>;
export default Footer;
