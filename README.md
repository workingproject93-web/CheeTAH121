# رفع الموقع واستعادة كلمة المرور عبر Telegram

## ملفات الموقع على GitHub

ارفع إلى جذر مستودع GitHub هذه الملفات الثلاثة فقط:

- `index.html`
- `style.css`
- `app.js`

يحتوي أعلى `app.js` على رابط Supabase ومفتاح **Publishable** العام. لا تضف كلمة مرور أو مفتاح `service_role` أو Bot Token إلى JavaScript.

في GitHub افتح **Settings > Pages**، واختر **Deploy from a branch**، ثم فرع `main` والمجلد `/ (root)`.

## تشخيص الاتصال بـ Supabase

- افتح الموقع من رابط GitHub Pages المنشور باستخدام `https://`، وليس بفتح `index.html` مباشرة (`file://`).
- تأكد أن رابط المشروع ومفتاح **Publishable** في أعلى `app.js` مأخوذان من المشروع نفسه في Supabase. لا تستخدم `service_role` أو مفتاحًا سريًا في الموقع.
- شغّل `supabase/schema.sql` في SQL Editor مرة واحدة، ثم شغّل `supabase/approval.sql`. إذا كان عمود `is_approved` أو جدول `profiles` غير موجود، سيطلب الموقع إكمال إعداد قاعدة البيانات بدل إظهار خطأ اتصال عام.
- لاستعادة كلمة المرور عبر Telegram، انشر Edge Function `telegram-password-reset` على المشروع نفسه، واستخدم أمر النشر `supabase functions deploy telegram-password-reset --no-verify-jwt`. أضف أسرار Telegram المطلوبة أدناه.
- يجب أن تطابق قيمة `SITE_URL` في أسرار الدالة أصل الموقع المنشور تمامًا، مثل `https://USERNAME.github.io`، دون مسار المستودع أو `/` في النهاية. إذا لم تُنشر الدالة، أو رُفض عنوان الموقع، سيعرض الموقع سببًا محددًا.

## موافقة المسؤول على الحسابات الجديدة

1. شغّل [`supabase/approval.sql`](./supabase/approval.sql) مرة واحدة في Supabase **SQL Editor**. لا ترفع هذا الملف إلى GitHub؛ ارفع ملفات الموقع الثلاثة فقط.
2. كل حساب جديد يبدأ بحالة انتظار، ولا يمكنه فتح المحادثات قبل موافقتك. الحسابات التي كانت موجودة قبل تشغيل SQL ستبقى معتمدة.
3. لمراجعة الحسابات المنتظرة شغّل في SQL Editor:

   ```sql
   select email, name, created_at
   from public.profiles
   where not is_approved
   order by created_at desc;
   ```

4. للموافقة على حساب بعينه، شغّل:

   ```sql
   update public.profiles
   set is_approved = true
   where lower(email) = lower('user@example.com');
   ```

   استبدل البريد بالبريد المطلوب. أخبر صاحبه أن يسجل الدخول مجددًا.
5. لإلغاء الموافقة:

   ```sql
   update public.profiles
   set is_approved = false
   where lower(email) = lower('user@example.com');
   ```

## تفعيل رمز الاستعادة إلى محادثتك الخاصة

الموقع الثابت لا يستطيع إرسال رسائل Telegram بأمان وحده؛ يقوم Supabase Edge Function بإرسال الرمز إلى محادثتك الخاصة فقط. ملفات الدالة وSQL تُستخدم داخل Supabase ولا تُرفع ضمن ملفات الموقع الثلاثة.

1. بعد تشغيل `supabase/schema.sql` الأساسي، شغّل محتوى [`supabase/telegram-recovery.sql`](./supabase/telegram-recovery.sql) مرة واحدة في Supabase **SQL Editor**.
2. أنشئ بوتًا عبر BotFather، وافتح محادثة خاصة معه وأرسل `/start`. استخدم **Chat ID لمحادثتك الخاصة مع البوت** (عادةً رقم موجب)، وليس Bot ID أو Chat ID لمجموعة.
3. من **Supabase > Edge Functions > Secrets** أضف:
   - `TELEGRAM_BOT_TOKEN` — رمز البوت من BotFather.
   - `TELEGRAM_ADMIN_CHAT_ID` — Chat ID لمحادثتك الخاصة مع البوت.
   - `RESET_CODE_PEPPER` — قيمة عشوائية طويلة، 32 حرفًا على الأقل.
   - `SITE_URL` — أصل الموقع فقط، مثل `https://USERNAME.github.io`، من دون `/REPOSITORY`.
   - `SUPABASE_URL` و`SUPABASE_SERVICE_ROLE_KEY` إذا لم يكونا متوفرين تلقائيًا للدالة.
4. انشر الدالة `telegram-password-reset` الموجودة في [`supabase/functions/telegram-password-reset/index.ts`](./supabase/functions/telegram-password-reset/index.ts) إلى Edge Functions. من مجلد المشروع، بعد تسجيل الدخول وربط المشروع باستخدام Supabase CLI:

   ```sh
   supabase link --project-ref PROJECT_REF
   supabase functions deploy telegram-password-reset --no-verify-jwt
   ```

5. أضف رابط GitHub Pages الكامل إلى **Supabase > Auth > URL Configuration > Redirect URLs**.

لا تضع `TELEGRAM_BOT_TOKEN` أو `SUPABASE_SERVICE_ROLE_KEY` في GitHub أو ترسلها في المحادثة. يرسل الموقع طلب الاستعادة؛ يصل الرمز إلى محادثتك الإدارية الخاصة فقط، ثم تعطيه لصاحب الحساب. الرمز صالح 10 دقائق وله حد للمحاولات.
