# الداشبورد (/admin)
1. اعملي مشروع مجاني على supabase.com.
2. من SQL Editor شغّلي `supabase/schema.sql`.
3. من Authentication ← Users ضيفي يوزر بإيميل yasmeenmwd@gmail.com وكلمة سر، واقفلي "Allow new users to sign up".
4. انسخي `.env.example` إلى `.env` وحطي Project URL و anon key (ونفس المتغيرين في Vercel)، وبعدين أعيدي النشر.
5. `npm install` ثم `npm run dev` وافتحي `/admin`، ودوسي "حفظ ونشر".

بعد أول حفظ، المحتوى بييجي من قاعدة البيانات، فتعديل `data.js` مش هيظهر للأقسام المحفوظة.
