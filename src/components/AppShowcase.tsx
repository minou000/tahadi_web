import { useState } from 'react';
import { BookOpen, CheckCircle2, Trophy, Users } from 'lucide-react';
import { APP_CONFIG } from '../config/appConfig';

export function AppShowcase() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      {/* Realistic minimalist Android device illustration framing the real app brand */}
      <div className="animate-float-gentle relative w-full max-w-[360px] rounded-[2.25rem] border border-[#0D243A]/15 bg-[#0D243A] p-2.5 shadow-[0_28px_64px_-24px_rgba(13,36,58,0.28)]">
        {/* Top subtle speaker slot */}
        <div
          aria-hidden="true"
          className="mx-auto mb-2 mt-1 h-1.5 w-14 rounded-full bg-white/15"
        />

        {/* Phone Screen */}
        <div className="overflow-hidden rounded-[1.7rem] bg-[#FAF9F6]">
          {/* Zellige accent bar */}
          <div
            aria-hidden="true"
            className="h-1.5 w-full bg-gradient-to-l from-[#0E6E6E] via-[#C4922A] to-[#B84F2A]"
          />

          {/* App header inside phone preview */}
          <div className="flex items-center justify-between border-b border-[#E5E1D8] bg-white px-4 py-3">
            <div className="text-right">
              <p className="font-display text-sm font-bold text-[#0D243A]">
                {APP_CONFIG.appName}
              </p>
              <p className="text-[11px] text-[#465868]">مشتة موالكية محمد · بوشقوف</p>
            </div>
            {APP_CONFIG.version ? (
              <span
                dir="ltr"
                className="text-[11px] font-semibold text-[#0E6E6E] tabular-nums"
              >
                v{APP_CONFIG.version}
              </span>
            ) : (
              <span className="text-[11px] font-medium text-[#465868]">Android</span>
            )}
          </div>

          {/* Center Logo Visual */}
          <div className="flex flex-col items-center justify-center bg-gradient-to-b from-white to-[#FAF9F6] px-4 pb-4 pt-5">
            {!imgFailed ? (
              <img
                src={APP_CONFIG.logoSrc}
                alt="شعار تطبيق تحدي الحي"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-36 w-36 object-contain sm:h-40 sm:w-40"
              />
            ) : (
              <div className="flex h-36 w-36 items-center justify-center rounded-2xl bg-[#FAF9F6] text-center sm:h-40 sm:w-40">
                <span className="font-display text-3xl font-extrabold text-[#0D243A]">
                  تحدي
                </span>
              </div>
            )}
            <p className="font-display mt-2 text-center text-sm font-bold text-[#0D243A]">
              تحدي اليوم جاهز لك
            </p>
            <p className="mt-0.5 text-center text-xs text-[#465868]">
              اختر مادتك وابدأ المراجعة الممتعة
            </p>
          </div>

          {/* Screen content cards preview */}
          <div className="space-y-2 px-4 pb-5">
            <div className="flex items-center gap-3 rounded-xl border border-[#E5E1D8] bg-white px-3 py-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0E6E6E]/10 text-[#0E6E6E]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1 text-right">
                <p className="truncate text-sm font-semibold text-[#0D243A]">
                  مراجعة الدروس
                </p>
                <p className="truncate text-[11px] text-[#465868]">
                  تمارين مبسطة حسب كل مستوى
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-[#E5E1D8] bg-white px-3 py-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#C4922A]/12 text-[#9A6F14]">
                <Trophy className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1 text-right">
                <p className="truncate text-sm font-semibold text-[#0D243A]">
                  التحديات التعليمية
                </p>
                <p className="truncate text-[11px] text-[#465868]">
                  مسابقات ممتعة تزيد من الحماس
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-[#E5E1D8] bg-white px-3 py-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#B84F2A]/10 text-[#B84F2A]">
                <Users className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1 text-right">
                <p className="truncate text-sm font-semibold text-[#0D243A]">
                  منافسة بين تلاميذ الحي
                </p>
                <p className="truncate text-[11px] text-[#465868]">
                  روح إيجابية وتشجيع مستمر
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-1.5 pt-1 text-[11px] font-medium text-[#0E6E6E]">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>تصميم عربي سهل ومناسب لجميع التلاميذ</span>
            </div>
          </div>
        </div>

        {/* Bottom subtle gesture indicator */}
        <div
          aria-hidden="true"
          className="mx-auto mb-1 mt-2 h-1 w-20 rounded-full bg-white/20"
        />
      </div>
    </div>
  );
}
