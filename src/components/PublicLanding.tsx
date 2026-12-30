import { useState } from 'react';
import { ArrowDown, Download } from 'lucide-react';
import { APP_CONFIG } from '../config/appConfig';
import { AppShowcase } from './AppShowcase';

const PILLARS = [
  {
    number: '01',
    title: 'تعلم منظم وممتع',
    body: 'محتوى تعليمي مبسط يساعد التلاميذ على فهم ومراجعة دروسهم بأسلوب شيق يبتعد عن الملل.',
  },
  {
    number: '02',
    title: 'تحديات تشعل روح الحماس',
    body: 'أسئلة ومسابقات تعليمية تشجع التلميذ على المثابرة وتحويل المراجعة اليومية إلى تجربة إيجابية.',
  },
  {
    number: '03',
    title: 'مبادرة قريبة من التلاميذ والأولياء',
    body: 'صفحة رسمية واحدة ومباشرة لتحميل نسخة Android (APK) بكل سهولة واطمئنان.',
  },
];

const INSTALL_STEPS = [
  {
    number: '01',
    title: 'تحميل ملف APK',
    body: 'اضغط على زر «تحميل التطبيق APK» ليبدأ تنزيل ملف التطبيق مباشرة على هاتف Android.',
  },
  {
    number: '02',
    title: 'فتح الملف بعد اكتمال التنزيل',
    body: 'اضغط على إشعار اكتمال التحميل، أو انتقل إلى تطبيق الملفات ثم مجلد «التنزيلات» (Downloads).',
  },
  {
    number: '03',
    title: 'السماح بالتثبيت من هذا المصدر',
    body: 'عند ظهور تنبيه الأمان في Android، اضغط «الإعدادات» ثم فعّل خيار «السماح من هذا المصدر» لمرة واحدة فقط.',
  },
  {
    number: '04',
    title: 'تثبيت التطبيق وبدء التحدي',
    body: 'اضغط «تثبيت»، وبعد ثوانٍ سيظهر تطبيق تحدي الحي على شاشة هاتفك وجاهزاً للاستخدام.',
  },
];

export function PublicLanding() {
  const [emblemFailed, setEmblemFailed] = useState(false);

  return (
    <main>
      {/* Hero Section */}
      <section
        id="hero"
        className="zellige-backdrop relative overflow-hidden border-b border-[#E5E1D8]"
      >
        {/* Delicate luminous veil to keep the zellige pattern refined and contrast WCAG AA */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#FAF9F6]/88 via-[#FAF9F6]/92 to-[#FAF9F6]"
        />

        <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8 lg:pb-20 lg:pt-16">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Right column (in RTL): Brand statement & primary APK download CTA */}
            <div className="animate-enter flex flex-col justify-center text-right lg:col-span-7">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-[#465868]">
                <span>مشتة موالكية محمد</span>
                <span aria-hidden="true" className="text-[#C4922A]">
                  ·
                </span>
                <span>بوشقوف</span>
                <span aria-hidden="true" className="text-[#C4922A]">
                  ·
                </span>
                <span>{APP_CONFIG.minAndroid}</span>
              </div>

              <h1
                className="font-display mt-5 text-[clamp(2.15rem,4.3vw,3.45rem)] font-extrabold leading-[1.24] tracking-tight text-[#0D243A]"
                style={{ textWrap: 'balance' }}
              >
                {APP_CONFIG.heroTitle}
              </h1>

              <p className="mt-5 max-w-xl text-lg leading-[1.8] text-[#465868] sm:text-xl">
                {APP_CONFIG.heroDescription}
              </p>

              {/* Primary Download Action */}
              <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <a
                  href={APP_CONFIG.apkUrl}
                  download={APP_CONFIG.apkFileName}
                  target="_top"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[58px] w-full items-center justify-center gap-3 whitespace-nowrap rounded-xl bg-[#0E6E6E] px-8 py-3.5 text-lg font-bold text-white shadow-[0_14px_30px_-12px_rgba(14,110,110,0.62)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#0A5656] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E6E6E] active:translate-y-0 sm:w-auto"
                >
                  <Download className="h-5 w-5" aria-hidden="true" />
                  <span>تحميل التطبيق APK</span>
                </a>

                <a
                  href="#install"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('install')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap px-2 py-2 text-sm font-semibold text-[#0D243A] transition-colors hover:text-[#0E6E6E]"
                >
                  <span>طريقة التثبيت على Android</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-4 min-h-[26px]">
                <p className="text-xs leading-relaxed text-[#465868]">
                  تحميل مباشر لملف التثبيت الرسمي بصيغة APK.
                </p>
              </div>
            </div>

            {/* Left column (in RTL): Authentic Android preview */}
            <div className="animate-enter-delay lg:col-span-5">
              <AppShowcase />
            </div>
          </div>

          {/* Full-width Release Specifications Strip directly below Hero split */}
          <dl className="animate-enter-delay mt-12 grid grid-cols-1 divide-y divide-[#E5E1D8] rounded-2xl border border-[#E5E1D8] bg-white sm:grid-cols-3 sm:divide-x sm:divide-x-reverse sm:divide-y-0 lg:mt-16">
            <div className="flex flex-col gap-1.5 px-6 py-5 text-right">
              <dt className="text-xs font-medium text-[#465868]">رقم الإصدار</dt>
              <dd className="font-display text-2xl font-bold text-[#0D243A] tabular-nums">
                {APP_CONFIG.version ? (
                  <span dir="ltr">v{APP_CONFIG.version}</span>
                ) : (
                  <span className="text-lg font-semibold text-[#465868]">قيد التحديد</span>
                )}
              </dd>
            </div>

            <div className="flex flex-col gap-1.5 px-6 py-5 text-right">
              <dt className="text-xs font-medium text-[#465868]">حجم الملف</dt>
              <dd className="font-display text-2xl font-bold text-[#0D243A] tabular-nums">
                {APP_CONFIG.fileSize ? (
                  <span dir="ltr">{APP_CONFIG.fileSize}</span>
                ) : (
                  <span className="text-lg font-semibold text-[#465868]">—</span>
                )}
              </dd>
            </div>

            <div className="flex flex-col gap-1.5 px-6 py-5 text-right">
              <dt className="text-xs font-medium text-[#465868]">تاريخ آخر تحديث</dt>
              <dd className="font-display text-xl font-bold text-[#0D243A] tabular-nums">
                {APP_CONFIG.lastUpdated ?? (
                  <span className="text-lg font-semibold text-[#465868]">—</span>
                )}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* About Section with Community Emblem */}
      <section
        id="about"
        className="scroll-mt-20 border-b border-[#E5E1D8] bg-white py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="flex justify-center lg:col-span-5">
              {!emblemFailed ? (
                <img
                  src={APP_CONFIG.emblemSrc}
                  alt="شعار مشتة موالكية محمد - بوشقوف"
                  referrerPolicy="no-referrer"
                  onError={() => setEmblemFailed(true)}
                  className="h-56 w-56 object-contain sm:h-72 sm:w-72"
                />
              ) : (
                <div className="flex h-56 w-56 items-center justify-center rounded-full border border-[#E5E1D8] bg-[#FAF9F6] p-6 text-center sm:h-72 sm:w-72">
                  <span className="font-display text-xl font-bold text-[#0D243A]">
                    مشتة موالكية محمد
                    <br />
                    بوشقوف
                  </span>
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              <h2
                className="font-display text-[clamp(1.75rem,3vw,2.4rem)] font-extrabold leading-tight text-[#0D243A]"
                style={{ textWrap: 'balance' }}
              >
                لماذا يحب التلاميذ تطبيق تحدي الحي؟
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-[1.85] text-[#465868] sm:text-lg">
                صُمّم تطبيق <strong className="font-semibold text-[#0D243A]">تحدي الحي</strong>{' '}
                ليرافق التلاميذ في مراجعة دروسهم اليومية ضمن بيئة محفزة وممتعة، ويوفر
                للأولياء رابطاً رسمياً واحداً وموثوقاً لتنزيل التطبيق.
              </p>

              <div className="mt-10 divide-y divide-[#E5E1D8] border-y border-[#E5E1D8]">
                {PILLARS.map((pillar) => (
                  <div
                    key={pillar.number}
                    className="grid grid-cols-[3rem_1fr] items-baseline gap-4 py-5"
                  >
                    <span className="font-display text-lg font-extrabold text-[#C4922A] tabular-nums">
                      {pillar.number}.
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#0D243A]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-[#465868]">
                        {pillar.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Android Installation Guide */}
      <section
        id="install"
        className="scroll-mt-20 border-b border-[#E5E1D8] bg-[#FAF9F6] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2
              className="font-display text-[clamp(1.75rem,3vw,2.4rem)] font-extrabold leading-tight text-[#0D243A]"
              style={{ textWrap: 'balance' }}
            >
              طريقة تثبيت التطبيق على هواتف Android
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#465868] sm:text-lg">
              أربع خطوات واضحة لتثبيت ملف APK مباشرة على هاتفك.
            </p>
          </div>

          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {INSTALL_STEPS.map((step) => (
              <div
                key={step.number}
                className="flex flex-col border-t border-[#0D243A]/20 pt-5"
              >
                <span className="font-display text-3xl font-extrabold text-[#0E6E6E] tabular-nums">
                  {step.number}
                </span>
                <h3 className="font-display mt-4 text-lg font-bold text-[#0D243A]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.75] text-[#465868]">
                  {step.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-[#E5E1D8] bg-white px-6 py-5 sm:px-8">
            <p className="text-sm leading-relaxed text-[#465868]">
              <strong className="font-semibold text-[#0D243A]">ملاحظة للأولياء:</strong> عند
              ظهور رسالة تنبيه من متصفح الهاتف أثناء تحميل ملف APK، فهي رسالة طبيعية يظهرها
              نظام Android لأي تطبيق يُحمَّل خارج متجر التطبيقات. تأكد دائماً من التحميل من
              هذه المنصة الرسمية فقط.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom Closing Download Call-to-Action */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto flex max-w-3xl flex-col items-center px-5 text-center sm:px-6">
          <h2
            className="font-display text-[clamp(1.65rem,3vw,2.25rem)] font-extrabold text-[#0D243A]"
            style={{ textWrap: 'balance' }}
          >
            جاهز لبدء التحدي؟
          </h2>
          <p className="mt-3 max-w-lg text-base leading-relaxed text-[#465868]">
            حمّل تطبيق تحدي الحي الآن على هاتف Android وابدأ مراجعة دروسك والمشاركة في
            التحديات التعليمية الممتعة.
          </p>
          <a
            href={APP_CONFIG.apkUrl}
            download={APP_CONFIG.apkFileName}
            target="_top"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-[56px] items-center justify-center gap-3 whitespace-nowrap rounded-xl bg-[#0E6E6E] px-9 py-3.5 text-lg font-bold text-white shadow-[0_14px_30px_-12px_rgba(14,110,110,0.55)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#0A5656] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E6E6E] active:translate-y-0"
          >
            <Download className="h-5 w-5" aria-hidden="true" />
            <span>تحميل التطبيق APK</span>
          </a>
        </div>
      </section>
    </main>
  );
}
