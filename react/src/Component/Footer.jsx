import React from "react";

const Footer = () => (
  <footer className="relative z-20 bg-slate-950 text-white pt-16 pb-8 border-t border-slate-900">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      
      {/* Upper Grid Layout */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-8 border-b border-slate-900 pb-12">
        
        {/* Brand Information Frame */}
        <div className="col-span-2 pr-4">
          <h3 className="text-xl font-black text-white tracking-[0.2em] mb-4">
            TOWN<span className="text-amber-500">EASE</span>
          </h3>
          <p className="text-slate-400 text-xs leading-relaxed max-w-xs font-medium">
            Redefining urban comfort with curated home solutions and trusted local service connections.
          </p>
          
          {/* Social Media SVG Vector Links Stack */}
          <div className="flex space-x-5 mt-6">
            <a href="#" className="text-slate-500 hover:text-amber-500 transition-colors duration-300">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.417 2.865 8.163 6.83 9.488.5.092.682-.217.682-.483 0-.237-.008-.888-.015-1.745-2.787.603-3.37-.948-3.37-.948-.454-1.156-1.11-1.46-1.11-1.46-.908-.618.068-.607.068-.607 1.007.07 1.532 1.033 1.532 1.033.896 1.532 2.36 1.09 2.937.835.097-.647.35-1.09.637-1.34-2.24-.254-4.59-1.12-4.59-4.96 0-1.09.39-1.984 1.03-2.68-.103-.255-.446-1.272.098-2.65 0 0 .84-.268 2.75 1.025A9.58 9.58 0 0112 7.82c.85.004 1.7.11 2.5.326 1.91-1.293 2.75-1.025 2.75-1.025.546 1.378.202 2.395.098 2.65.64.696 1.03 1.59 1.03 2.68 0 3.848-2.35 4.704-4.597 4.956.357.306.674.912.674 1.84 0 1.332-.012 2.417-.012 2.747 0 .267.18.577.688.484C19.137 20.18 22 16.43 22 12.017 22 6.484 17.523 2 12 2z"/>
              </svg>
            </a>
            <a href="#" className="text-slate-500 hover:text-amber-500 transition-colors duration-300">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.616 5.617c-.707.314-1.465.526-2.264.622.814-.488 1.439-1.261 1.733-2.183-.765.454-1.611.784-2.507.97a4.264 4.264 0 00-7.265 3.871A12.04 12.04 0 013.682 4.09c-.833 1.517-.432 3.42 1.002 4.417a4.237 4.237 0 01-1.936-.534v.05c0 1.638 1.168 3.003 2.716 3.313a4.254 4.254 0 01-1.921.072c.433 1.348 1.677 2.332 3.155 2.36A8.52 8.52 0 013.882 17c-.36 0-.713-.021-1.056-.062 1.488.956 3.242 1.512 5.137 1.512 6.16 0 9.535-5.11 9.535-9.535 0-.145-.003-.29-.01-.433.655-.472 1.223-1.06 1.67-1.728z"/>
              </svg>
            </a>
            <a href="#" className="text-slate-500 hover:text-amber-500 transition-colors duration-300">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7.746 3c-1.353 0-2.453 1.1-2.453 2.453v13.094c0 1.353 1.1 2.453 2.453 2.453h8.508c1.353 0 2.453-1.1 2.453-2.453V5.453c0-1.353-1.1-2.453-2.453-2.453H7.746zm0-2h8.508c2.45 0 4.453 2 4.453 4.453v13.094c0 2.45-2 4.453-4.453 4.453H7.746c-2.45 0-4.453-2-4.453-4.453V5.453C3.293 3 5.3 1 7.746 1zM12 7.746c-2.344 0-4.254 1.91-4.254 4.254s1.91 4.254 4.254 4.254 4.254-1.91 4.254-4.254-1.91-4.254-4.254zm0 6.508c-1.24 0-2.254-1.014-2.254-2.254s1.014-2.254 2.254-2.254 2.254 1.014 2.254 2.254-1.014 2.254-2.254 2.254zM16.59 5.86c0-.528.43-.958.958-.958s.958.43.958.958-.43.958-.958.958-.958-.958z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Column 1 - Quick Links */}
        <div>
          <h4 className="text-xs uppercase tracking-[0.15em] font-black mb-5 text-amber-500">
            Company
          </h4>
          <ul className="space-y-3 text-[13px] font-bold tracking-wide">
            <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">About Us</a></li>
            <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Our Products</a></li>
            <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Careers</a></li>
            <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Blog</a></li>
          </ul>
        </div>

        {/* Column 2 - Services */}
        <div>
          <h4 className="text-xs uppercase tracking-[0.15em] font-black mb-5 text-amber-500">
            Services
          </h4>
          <ul className="space-y-3 text-[13px] font-bold tracking-wide">
            <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Plumbing</a></li>
            <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Electrical</a></li>
            <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Handyman</a></li>
            <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Cleaning</a></li>
          </ul>
        </div>

        {/* Column 3 - Support */}
        <div>
          <h4 className="text-xs uppercase tracking-[0.15em] font-black mb-5 text-amber-500">
            Support
          </h4>
          <ul className="space-y-3 text-[13px] font-bold tracking-wide">
            <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Help Center</a></li>
            <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">FAQs</a></li>
            <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Contact Us</a></li>
            <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Privacy Policy</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Frame */}
      <div className="mt-8 flex flex-col md:flex-row justify-between items-center text-[11px] font-bold tracking-wider text-slate-500 uppercase">
        <p>© 2026 TOWNEASE. All rights reserved.</p>
        <p className="mt-2 md:mt-0 font-medium">
          Crafted for <span className="text-amber-500 font-bold">Modern Living</span>
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
