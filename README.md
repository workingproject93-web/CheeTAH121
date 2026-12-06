# رفع الموقع واستعادة كلمة المرور عبر Telegram

## ملفات الموقع على GitHub

ارفع إلى جذر مستودع GitHub هذه الملفات الثلاثة فقط:

- `index.html`
- `style.css`
- `app.js`

يحتوي أعلى `app.js` على رابط Supabase ومفتاح **Publishable** العام. لا تضف كلمة مرور أو مفتاح `service_role` أو Bot Token إلى JavaScript.

في GitHub افتح **Settings > Pages**، واختر **Deploy from a branch**، ثم فرع `main` والمجلد `/ (root)`.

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
