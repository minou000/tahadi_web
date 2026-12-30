import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { APP_CONFIG } from '../config/appConfig';

const NAV_ITEMS = [
  { id: 'hero', label: 'الرئيسية' },
  { id: 'about', label: 'عن التطبيق' },
  { id: 'install', label: 'طريقة التثبيت' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E1D8] bg-[#FAF9F6]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('hero');
          }}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E6E6E]"
        >
          <img
            src={APP_CONFIG.logoSrc}
            alt="شعار تحدي الحي"
            referrerPolicy="no-referrer"
            className="h-9 w-9 shrink-0 object-contain"
          />
          <span className="font-display whitespace-nowrap text-lg font-extrabold tracking-tight text-[#0D243A]">
            {APP_CONFIG.appName}
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
              className="shrink-0 whitespace-nowrap border-b border-transparent py-1 text-[15px] font-medium text-[#465868] transition-colors duration-150 hover:border-[#0E6E6E] hover:text-[#0D243A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E6E6E]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={APP_CONFIG.apkUrl}
            download={APP_CONFIG.apkFileName}
            target="_top"
            rel="noopener noreferrer"
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#0E6E6E] px-4 py-2 text-sm font-bold text-white transition-colors duration-150 hover:bg-[#0A5656] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E6E6E] sm:inline-flex"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>تحميل APK</span>
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E5E1D8] bg-white text-[#0D243A] transition-colors hover:border-[#0E6E6E] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E5E1D8] bg-[#FAF9F6] px-5 py-4 md:hidden">
          <nav aria-label="قائمة الجوال" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className="flex min-h-[44px] w-full items-center rounded-lg px-3 text-right text-[15px] font-medium text-[#0D243A] transition-colors hover:bg-[#0E6E6E]/8"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 border-t border-[#E5E1D8] pt-3">
              <a
                href={APP_CONFIG.apkUrl}
                download={APP_CONFIG.apkFileName}
                target="_top"
                rel="noopener noreferrer"
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0E6E6E] px-4 text-sm font-bold text-white transition-colors hover:bg-[#0A5656]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>تحميل التطبيق APK</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
