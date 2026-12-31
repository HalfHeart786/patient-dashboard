import { FiBell, FiSettings } from "react-icons/fi";

const NAV_LINKS = ['Overview', 'Patients', 'Schedule', 'Message', 'Transactions'];

export default function TopNav() {
  return (
    <header className="sticky top-0 z-50 bg-brand-white border-b border-brand-border shadow-nav">
      <div className="flex items-center justify-between px-6 md:px-8 h-[72px]">

        <div className="flex items-center gap-2.5 font-extrabold text-[20px] text-brand-primary tracking-tight shrink-0">
          <svg width="30" height="30" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="32" height="32" rx="8" fill="#01B8AA" />
            <path d="M16 8v16M8 16h16" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="16" cy="16" r="4" fill="white" />
          </svg>
          <span className="hidden sm:block">Tech.Care</span>
        </div>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href="#"
              className={`text-sm font-semibold px-4 py-2 rounded-full transition-colors ${
                link === 'Patients'
                  ? 'bg-brand-accent text-white'
                  : 'text-brand-secondary hover:text-brand-primary hover:bg-brand-bg'
              }`}
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2.5 cursor-pointer">
            <img
              src="https://i.pravatar.cc/80?img=12"
              alt="Dr. Jose Simmons"
              className="w-9 h-9 rounded-full object-cover border-2 border-brand-accent"
            />
            <div className="hidden sm:block text-left">
              <p className="text-sm font-bold text-brand-primary leading-tight">Dr. Jose Simmons</p>
              <p className="text-xs text-brand-secondary">General Practitioner</p>
            </div>
          </div>

          <button
            aria-label="Settings"
            className="w-9 h-9 flex items-center justify-center rounded-full bg-brand-bg text-brand-secondary hover:bg-brand-border transition-colors"
          >
            <FiSettings/>
          </button>

          <button
            aria-label="Notifications"
            className="w-9 h-9 flex items-center justify-center rounded-full bg-brand-bg text-brand-secondary hover:bg-brand-border transition-colors"
          >
            <FiBell />
          </button>
        </div>

      </div>
    </header>
  );
}
