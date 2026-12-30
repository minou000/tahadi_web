import { useState } from 'react';
import { APP_CONFIG } from '../config/appConfig';

export function Footer() {
  const [emblemFailed, setEmblemFailed] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-[#E5E1D8] bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-3.5">
          {!emblemFailed ? (
            <img
              src={APP_CONFIG.emblemSrc}
              alt="شعار مشتة موالكية محمد - بوشقوف"
              referrerPolicy="no-referrer"
              onError={() => setEmblemFailed(true)}
              className="h-12 w-12 shrink-0 object-contain"
            />
          ) : (
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#E5E1D8] bg-[#FAF9F6] text-xs font-bold text-[#0D243A]">
              بوشقوف
            </div>
          )}
          <div className="text-right">
            <p className="font-display text-base font-bold text-[#0D243A]">
              {APP_CONFIG.siteTitle}
            </p>
            <p className="text-sm text-[#465868]">مشتة موالكية محمد — بوشقوف</p>
          </div>
        </div>

        <nav
          aria-label="روابط التذييل"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#465868]"
        >
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('hero');
            }}
            className="whitespace-nowrap transition-colors hover:text-[#0D243A]"
          >
            الرئيسية
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('about');
            }}
            className="whitespace-nowrap transition-colors hover:text-[#0D243A]"
          >
            عن التطبيق
          </a>
          <a
            href="#install"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('install');
            }}
            className="whitespace-nowrap transition-colors hover:text-[#0D243A]"
          >
            طريقة التثبيت
          </a>
        </nav>
      </div>

      <div className="border-t border-[#E5E1D8]/70">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-5 py-4 text-xs text-[#465868] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <span>
            جميع الحقوق محفوظة © {new Date().getFullYear()} {APP_CONFIG.siteTitle}
          </span>
          <span>ملف التثبيت الرسمي لأجهزة Android (APK)</span>
        </div>
      </div>
    </footer>
  );
}
