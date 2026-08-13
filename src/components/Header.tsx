import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import appingLogo from "@/assets/apping-logo.png";

const growth = [
  ["Hunter", "AI lead generation", "/#hunter"],
  ["Compass", "Content intelligence", "/#compass"],
  ["Closer", "Relationship intelligence", "/#closer"],
];
const solutions = [
  ["AI Marketing Team", "AI + human marketing", "/ai-marketing"],
  ["Professional Training", "AI courses & workshops", "/professional-training"],
  ["Process Outsourcing", "Talent placement", "/services"],
  ["Apping HRM", "HR & payroll platform", "/apping-hrm"],
  ["HK Technology Voucher", "Technology funding", "/technology-voucher"],
];

const Drop = ({ label, items, active, activeHref }: { label: string; items: string[][]; active: boolean; activeHref: (href: string) => boolean }) => (
  <div className="relative group">
    <button className={`relative flex items-center gap-1 py-5 text-sm transition-colors ${active ? "font-bold text-white" : "text-white/80 hover:text-white"}`}>
      {label}<ChevronDown size={13}/>
      {active && <span className="absolute inset-x-0 bottom-2 h-0.5 rounded-full bg-[#e98556]" />}
    </button>
    <div className="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 absolute top-full left-0 w-64 rounded-xl border border-[#e8e3f0] bg-white p-2 shadow-2xl transition-all">
      {items.map(([title, sub, href]) => <Link key={title} to={href} className={`block rounded-lg border-l-2 px-3 py-2 ${activeHref(href) ? "border-[#e98556] bg-[#f8f6fb]" : "border-transparent hover:bg-[#f8f6fb]"}`}><span className={`block text-sm font-bold ${activeHref(href) ? "text-[#e98556]" : "text-[#312f58]"}`}>{title}</span><span className="text-xs text-[#9c97ae]">{sub}</span></Link>)}
    </div>
  </div>
);

const Header = () => {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const isRouteActive = (href: string) => {
    const [path, targetHash = ""] = href.split("#");
    if (targetHash) return pathname === (path || "/") && hash === `#${targetHash}`;
    return pathname === href;
  };
  const growthActive = pathname === "/";
  const solutionsActive = solutions.some(([, , href]) => isRouteActive(href));
  return <header className="fixed inset-x-0 top-0 z-50 bg-[#312f58]/95 backdrop-blur-md shadow-lg">
    <div className="container flex h-[72px] items-center justify-between">
      <Link to="/" className="flex items-center gap-2.5 text-white"><img src={appingLogo} className="h-9 w-9 brightness-0 invert" alt="Apping Technology"/><span className="text-lg font-bold">Apping Technology</span></Link>
      <nav className="hidden lg:flex items-center gap-6">
        <Drop label="Apping Growth" items={growth} active={growthActive} activeHref={isRouteActive}/><Drop label="Other Solutions" items={solutions} active={solutionsActive} activeHref={isRouteActive}/>
        {[['About','/about'],['Blog','/blog'],['Careers','/careers'],['Contact','/contact']].map(([t,h])=><Link key={t} to={h} className={`relative py-5 text-sm transition-colors ${isRouteActive(h) ? "font-bold text-white after:absolute after:inset-x-0 after:bottom-2 after:h-0.5 after:rounded-full after:bg-[#e98556]" : "text-white/80 hover:text-white"}`}>{t}</Link>)}
        <a href="https://compass.apping.cloud/" target="_blank" rel="noreferrer" className="text-sm text-white/80 hover:text-white">Log in</a>
      </nav>
      <button className="lg:hidden text-white p-2" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button>
    </div>
    {open && <nav className="lg:hidden max-h-[calc(100vh-72px)] overflow-auto border-t border-white/10 bg-[#312f58] px-6 py-5 text-white">
      <p className={`mb-2 text-xs uppercase tracking-widest ${growthActive ? "font-bold text-[#e98556]" : "text-white/50"}`}>Apping Growth</p>{growth.map(([t,,h])=><Link onClick={()=>setOpen(false)} key={t} to={h} className={`block border-l-2 py-2 pl-3 ${isRouteActive(h) ? "border-[#e98556] font-bold text-[#e98556]" : "border-transparent"}`}>{t}</Link>)}
      <p className={`mb-2 mt-4 text-xs uppercase tracking-widest ${solutionsActive ? "font-bold text-[#e98556]" : "text-white/50"}`}>Other Solutions</p>{solutions.map(([t,,h])=><Link onClick={()=>setOpen(false)} key={t} to={h} className={`block border-l-2 py-2 pl-3 ${isRouteActive(h) ? "border-[#e98556] font-bold text-[#e98556]" : "border-transparent"}`}>{t}</Link>)}
      {[['About','/about'],['Blog','/blog'],['Careers','/careers'],['Contact','/contact']].map(([t,h])=><Link onClick={()=>setOpen(false)} key={t} to={h} className={`block border-l-2 py-2 pl-3 ${isRouteActive(h) ? "border-[#e98556] font-bold text-[#e98556]" : "border-transparent"}`}>{t}</Link>)}
      <a href="https://compass.apping.cloud/" className="mt-3 inline-block rounded-lg bg-[#e98556] px-5 py-3 font-bold">Log in</a>
    </nav>}
  </header>;
};
export default Header;
