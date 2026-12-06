# النشر على Vercel وإعداد قاعدة البيانات على Supabase

## 1. النشر على Vercel

هذا المشروع موقع ثابت (`index.html`, `style.css`, `app.js`) ومجهز بملف `vercel.json` و`.vercelignore` (لاستبعاد مجلد `supabase/` من النشر العام).

1. ارفع محتويات مجلد `PI6` إلى مستودع GitHub أو انشر مباشرة عبر Vercel CLI:
   ```sh
   npx vercel --prod
   ```
2. عند الربط عبر لوحة Vercel:
   - **Framework Preset**: `Other`
   - **Build Command**: اتركه فارغًا
   - **Output Directory**: `.` (الجذر)
3. بعد النشر ستحصل على رابط مثل `https://your-project.vercel.app`.

## 2. إعداد قاعدة البيانات على Supabase

1. افتح لوحة Supabase للمشروع (`https://vqiqygkbdkbcgychbaup.supabase.co`) ثم انتقل إلى **SQL Editor**.
2. انسخ محتوى [`supabase/schema.sql`](./supabase/schema.sql) بالكامل والصقه ثم اضغط **Run**.
3. هذا السكربت ينشئ (بشكل آمن وقابل لإعادة التشغيل دون حذف البيانات):
   - جدول `profiles` مع نظام موافقة المسؤول (`is_approved`) ومشغّل إنشاء الملف الشخصي تلقائيًا عند التسجيل.
   - جداول المحادثات والأعضاء والرسائل والحضور (`conversations`, `conversation_members`, `messages`, `chat_presence`).
   - سلة التخزين الخاصة بالمرفقات (`chat-attachments`) وسياسات الأمان (RLS).
   - جداول ودوال استعادة كلمة المرور عبر Telegram (`telegram_password_resets`, `telegram_password_reset_limits`).

> إذا أنشأت مشروع Supabase جديدًا، حدّث قيمتي `SUPABASE_URL` و`SUPABASE_PUBLISHABLE_KEY` في أول سطرين من `app.js` (لا تضع أبدًا `service_role` أو `TELEGRAM_BOT_TOKEN` في `app.js`).

## 3. ضبط روابط Redirect في Supabase Auth

في لوحة Supabase افتح **Authentication > URL Configuration**:
- اجعل **Site URL** رابط موقعك على Vercel، مثل:
  `https://your-project.vercel.app`
- أضف إلى **Redirect URLs**:
  `https://your-project.vercel.app/**`

## 4. نشر دالة استعادة كلمة المرور عبر Telegram (اختياري)

من داخل مجلد `PI6`:
```sh
supabase link --project-ref vqiqygkbdkbcgychbaup
supabase functions deploy telegram-password-reset --no-verify-jwt
```

ثم في **Supabase > Edge Functions > Secrets** أضف:
- `TELEGRAM_BOT_TOKEN`: توكن البوت من BotFather
- `TELEGRAM_ADMIN_CHAT_ID`: رقم محادثتك الخاصة مع البوت
- `RESET_CODE_PEPPER`: نص عشوائي طويل (32 حرفًا على الأقل)
- `SITE_URL`: رابط موقعك على Vercel مثل `https://your-project.vercel.app` (ويمكن وضع أكثر من رابط مفصولًا بفاصلة `,`)

## 5. الموافقة على الحسابات الجديدة

- لمعرفة الحسابات المنتظرة:
  ```sql
  select email, name, created_at
  from public.profiles
  where not is_approved
  order by created_at desc;
  ```
- للموافقة على حساب:
  ```sql
  update public.profiles
  set is_approved = true
  where lower(email) = lower('user@example.com');
  ```
