# DEMOPOST — Netlify Starter

DEMOPOST គឺជា starter project សម្រាប់ Social Media Management Dashboard។

## មានអ្វីខ្លះ
- Landing page + responsive dashboard UI
- Register / Login / Logout តាម Supabase Auth
- Dashboard: overview, posts, calendar, membership, settings
- Post composer រក្សាទុកជា draft ក្នុង Supabase
- Netlify Function health check
- SQL schema និង Row Level Security (RLS)
- Facebook connection area ជា placeholder រង់ចាំ Meta App credentials និង App Review

> ចំណាំ៖ ការបង្ហោះទៅ Facebook/Instagram និង Auto Reply មិនអាចដំណើរការពិតបានទេ រហូតដល់បង្កើត Meta Developer App, កំណត់ OAuth/permissions, ទទួលការអនុម័តដែលត្រូវការ និងបញ្ចូល credentials។ មិនមានការបញ្ជាក់ថា Meta អនុម័ត App នោះទេ។ Membership payment ក៏មិនទាន់ភ្ជាប់ payment provider ដែរ។

## 1) បង្កើត Supabase
1. បង្កើត project ថ្មីនៅ https://supabase.com
2. ចូល Project Settings → API
3. ចម្លង Project URL និង anon/public key
4. ចូល SQL Editor ហើយ Run `supabase/schema.sql`

## 2) កំណត់ Netlify
1. Upload ZIP នេះទៅ GitHub repository
2. Netlify → Add new site → Import from Git
3. Build command ទុកទទេ
4. Publish directory ដាក់ `public`
5. Site configuration → Environment variables បន្ថែម៖
   - `SUPABASE_URL` = Supabase Project URL
   - `SUPABASE_ANON_KEY` = Supabase anon/public key
6. Deploy site ម្តងទៀត

## 3) កំណត់ Supabase URL
បើក `public/config.js` ហើយដាក់ URL និង anon key របស់អ្នក។ កូនសោ anon អាចប្រើនៅ browser បាន ព្រោះ RLS ជាអ្នកការពារទិន្នន័យ។ កុំដាក់ `service_role` key នៅក្នុង frontend។

## 4) បើក Email verification
Supabase → Authentication → Providers → Email → បើក Confirm email។
បន្ថែម Netlify domain នៅ Authentication → URL Configuration → Redirect URLs។

## 5) សាកល្បង
- បើក website → Create account → ពិនិត្យ email → Login
- ចូល Posts → បង្កើត draft → Save Draft
- សាកល្បងលើ iPhone Safari

## Meta / Facebook integration (ជំហានបន្ទាប់)
បង្កើត Meta app នៅ https://developers.facebook.com/ ។ ត្រូវកំណត់ OAuth redirect URI, app domains, HTTPS, privacy policy និងសិទ្ធិដែល Meta អនុញ្ញាត។ កុំចែករំលែក App Secret ឬ access token ជាសាធារណៈ។ ការបង្ហោះ និង auto-reply ត្រូវប្រើ Graph API តាម permission និង review របស់ Meta។

## សុវត្ថិភាព
- កុំដាក់ secret keys ក្នុង `public/config.js`។
- កុំបិទ RLS។
- កុំប្រើ production customer data មុនពេលសាកល្បង និងពិនិត្យសុវត្ថិភាព។
