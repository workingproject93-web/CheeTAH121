# رفع الموقع وإعداد Supabase

## ملفات الموقع على GitHub

ارفع إلى جذر مستودع GitHub هذه الملفات الثلاثة فقط:

- `index.html`
- `style.css`
- `app.js`

يحتوي أعلى `app.js` على رابط Supabase ومفتاح **Publishable** العام. لا تضف كلمة مرور أو مفتاح `service_role` أو Bot Token إلى JavaScript.

في GitHub افتح **Settings > Pages**، واختر **Deploy from a branch**، ثم فرع `main` والمجلد `/ (root)`.

## إعداد قاعدة البيانات — سكربت SQL واحد

1. افتح [`supabase/schema.sql`](./supabase/schema.sql)، وانسخ **محتوى الملف كاملًا** إلى Supabase **SQL Editor** ثم اضغط **Run**.
2. هذا السكربت يجهز الحسابات والملفات الشخصية والمحادثات والرسائل والمرفقات، ويضيف موافقة الحسابات الجديدة وجداول استعادة كلمة المرور عبر Telegram. يمكن تشغيله مرة أخرى لتحديث السياسات والدوال؛ لا يحذف المحادثات أو الحسابات.
3. الحسابات التي كانت موجودة وقت التفعيل تبقى معتمدة، وأي حساب يُنشأ بعد ذلك يبدأ بانتظار الموافقة.
4. لا تلصق `approval.sql` أو `telegram-recovery.sql` بعد تشغيل السكربت الكامل؛ مضمونهما موجود في `schema.sql`.

## تشخيص الاتصال بـ Supabase

- رابط موقعك المنشور هو `https://workingproject93-web.github.io/CheeTAH121/`. افتحه باستخدام `https://`، وليس بفتح `index.html` مباشرة (`file://`).
- تأكد أن رابط المشروع ومفتاح **Publishable** في أعلى `app.js` مأخوذان من المشروع نفسه في Supabase. لا تستخدم `service_role` أو مفتاحًا سريًا في الموقع.
- إذا كان عمود `is_approved` أو جدول `profiles` غير موجود، أعد تشغيل سكربت `supabase/schema.sql` الكامل.
- لاستعادة كلمة المرور عبر Telegram، انشر Edge Function `telegram-password-reset` على المشروع نفسه، واستخدم أمر النشر `supabase functions deploy telegram-password-reset --no-verify-jwt`. أضف أسرار Telegram المطلوبة أدناه.
- يجب أن تطابق قيمة `SITE_URL` في أسرار الدالة أصل الموقع المنشور تمامًا، مثل `https://USERNAME.github.io`، دون مسار المستودع أو `/` في النهاية. إذا لم تُنشر الدالة، أو رُفض عنوان الموقع، سيعرض الموقع سببًا محددًا.

## موافقة المسؤول على الحسابات الجديدة

1. نفّذ سكربت `supabase/schema.sql` الكامل كما في القسم السابق. لا ترفع ملفات SQL إلى GitHub؛ ارفع ملفات الموقع الثلاثة فقط.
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

## تفعيل رمز الاستعادة المكوّن من 4 أرقام إلى محادثتك الخاصة

الموقع الثابت لا يستطيع إرسال رسائل Telegram بأمان وحده؛ يقوم Supabase Edge Function بإرسال الرمز إلى محادثتك الخاصة فقط. ملفات الدالة وSQL تُستخدم داخل Supabase ولا تُرفع ضمن ملفات الموقع الثلاثة.

1. أنشئ بوتًا عبر BotFather، وافتح محادثة خاصة معه وأرسل `/start`. استخدم **Chat ID لمحادثتك الخاصة مع البوت** (عادةً رقم موجب)، وليس Bot ID أو Chat ID لمجموعة.
2. من **Supabase > Edge Functions > Secrets** أضف:
   - `TELEGRAM_BOT_TOKEN` — رمز البوت من BotFather.
   - `TELEGRAM_ADMIN_CHAT_ID` — Chat ID لمحادثتك الخاصة مع البوت. هذا هو المكان الآمن لوضع الـ ID؛ لا تضعه في `app.js`.
   - `RESET_CODE_PEPPER` — قيمة عشوائية طويلة، 32 حرفًا على الأقل.
   - `SITE_URL` — أصل موقعك فقط: `https://workingproject93-web.github.io`. لا تضف `/CheeTAH121/` هنا؛ فهذا المسار مطلوب في الرابط الكامل للموقع فقط. يجب أن يطابق اسم النطاق و`https` حرفيًا؛ لا تضع `file://` أو `localhost`.
   - `SUPABASE_URL` و`SUPABASE_SERVICE_ROLE_KEY` إذا لم يكونا متوفرين تلقائيًا للدالة.
3. أعد نشر الدالة `telegram-password-reset` بعد كل تعديل عليها، ومنها تغيير رمز الاستعادة إلى 4 أرقام. استخدم المجلد `pi5` الذي يحتوي `supabase/config.toml`، وسجّل الدخول واربط المشروع نفسه باستخدام Supabase CLI:

   ```sh
   supabase link --project-ref PROJECT_REF
   supabase functions deploy telegram-password-reset --no-verify-jwt
   ```

4. أضف رابط GitHub Pages الكامل `https://workingproject93-web.github.io/CheeTAH121/` إلى **Supabase > Auth > URL Configuration > Redirect URLs**. هذا الرابط الكامل مختلف عن قيمة `SITE_URL`، التي لا تحتوي مسار المستودع.

لا تضع `TELEGRAM_BOT_TOKEN` أو `SUPABASE_SERVICE_ROLE_KEY` أو `TELEGRAM_ADMIN_CHAT_ID` في GitHub أو في ملفات JavaScript. يرسل الموقع طلب الاستعادة؛ يصل الرمز المكوّن من 4 أرقام إلى محادثتك الخاصة فقط، ثم تعطيه لصاحب الحساب ليدخله ويختار كلمة مرور جديدة. الرمز صالح 10 دقائق، وبحد أقصى 5 محاولات للتحقق.

## تشغيل صفحة الموقع

ارفع النسخة الأخيرة من `index.html` و`style.css` و`app.js` إلى مستودع `CheeTAH121`، ثم انتظر انتهاء نشر GitHub Pages وافتح `https://workingproject93-web.github.io/CheeTAH121/`. الفحص أظهر أن النسخة المنشورة من `app.js` أقدم من النسخة الحالية في هذا المجلد. إذا لم تصل استجابة `OPTIONS` ناجحة من الدالة بعد ضبط `SITE_URL`، فانشر الدالة مجددًا على مشروع Supabase نفسه من مجلد `pi5`:

```sh
supabase link --project-ref vqiqygkbdkbcgychbaup
supabase functions deploy telegram-password-reset --no-verify-jwt
```
