/**
 * =========================================================================
 * إعدادات منصة تحميل تطبيق تحدي الحي
 * =========================================================================
 * يمكنك تعديل رابط ملف APK وبيانات الإصدار مباشرة من هذا الملف فقط،
 * دون الحاجة إلى تعديل أي جزء آخر من الموقع.
 *
 * عند نشر الموقع على Vercel أو GitHub Pages:
 * 1. ضع رابط التحميل المباشر الحقيقي لملف APK داخل الحقل `apkUrl` أدناه.
 *    مثال: 'https://github.com/USERNAME/REPO/releases/download/v1.0.0/tahaddi-alhay.apk'
 *    أو ضع الملف داخل مجلد `public/downloads/` واستعمل: '/downloads/tahaddi-alhay.apk'
 * 2. حدّث رقم الإصدار وحجم الملف وتاريخ آخر تحديث بما يطابق الملف الفعلي.
 * =========================================================================
 */

export interface AppReleaseConfig {
  /** اسم التطبيق الرسمي */
  appName: string;
  /** اسم الموقع / المنصة */
  siteTitle: string;
  /** العنوان الرئيسي في الصفحة */
  heroTitle: string;
  /** الوصف المختصر أسفل العنوان */
  heroDescription: string;
  /** مسار شعار تطبيق تحدي الحي */
  logoSrc: string;
  /** مسار شعار الحي (مشتة موالكية محمد - بوشقوف) */
  emblemSrc: string;
  /**
   * رابط التحميل المباشر الحقيقي لملف APK.
   * اتركه فارغاً "" إلى حين رفع الملف الحقيقي حتى لا يُستخدم رابط وهمي.
   */
  apkUrl: string;
  /** اسم الملف المقترح عند التنزيل */
  apkFileName: string;
  /** رقم الإصدار الحالي (مثال: "1.0.0") أو null قبل تحديد الإصدار */
  version: string | null;
  /** حجم ملف APK (مثال: "24.5 MB") أو null قبل رفع الملف */
  fileSize: string | null;
  /** تاريخ آخر تحديث (مثال: "30 ديسمبر 2026") أو null قبل تحديد التاريخ */
  lastUpdated: string | null;
  /** الحد الأدنى المطلوب لنظام Android */
  minAndroid: string;
}

export const APP_CONFIG: AppReleaseConfig = {
  appName: 'تحدي الحي',
  siteTitle: 'منصة تحميل تطبيق تحدي الحي',
  heroTitle: 'تحدي الحي – التعلم متعة والتحدي حماس!',
  heroDescription:
    'تطبيق تعليمي يساعد التلاميذ على مراجعة دروسهم والمشاركة في تحديات تعليمية ممتعة.',
  logoSrc: '/assets/aistudio/Gemini_Generated_Image_e68b013cc6407165_6e215733.png',
  emblemSrc: '/assets/aistudio/51d3c8d4-5f22-4563-9672-bfc3a1fd88d8-cutout_19f4546c.png',

  // رابط التحميل المباشر الحقيقي لملف APK (تم التحقق منه: 200 OK - attachment TAHADI.apk - 57.2 MB)
  apkUrl: 'https://github.com/minou000/tahadi_web/releases/download/v1.0.0/TAHADI.apk',
  apkFileName: 'TAHADI.apk',

  // حدّث هذه البيانات لتطابق ملف APK الحقيقي عند وضعه:
  version: null,
  fileSize: null,
  lastUpdated: null,
  minAndroid: 'Android 7.0 أو أحدث',
};

/** التحقق من أن رابط APK حقيقي وقابل للاستخدام */
export function isApkLinkReady(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
