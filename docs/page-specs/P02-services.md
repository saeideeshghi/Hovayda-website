> به‌روزرسانی قالب: هدر، منو، فوتر، CTA، فونت‌ها و FAQ اکنون مشترک با صفحهٔ اصلی‌اند. هرو از PageHero استفاده می‌کند و ارتفاعش تابع viewport است. اطلاعات ثابت ارتفاع و قالب در متن تاریخی زیر دیگر مبنای رابط عمومی نیستند. بخش‌های اختصاصی خدمات حفظ شده‌اند.

# Services page

Route /services, source DEV. 4056:1494 desktop and 4056:1760 mobile, matching local final Services exports. Uses existing fonts, header, approved compact footer, consultation CTA and shared animated FAQ. No Figma changes and no new dependencies.

Hero is 1024px desktop / 956px at 440px mobile, with separate art-directed local source images. Service selection defaults to content: eight vertical desktop options with keyboard arrows/Home/End, mobile accordion with content first. Each option shows its relevant description and consultation destination. Hashes from home service cards select the matching option; support maps to performance analysis.

Process uses original four numbered SVGs and directional arrows, four columns desktop / two columns mobile. Consultation block follows source text and pill layout. FAQ shares the existing 320ms disclosure implementation and allows shorter mobile question text from source. Header current-page state is derived from pathname.

Original PNGs live in Assets/Images/Services, optimized WebP in public/assets/services-page. Numbered process icons and chevrons are local. Desktop service backdrop includes a transparent area reserved for the original sidebar, so the image slot clips that area rather than displaying white behind text.

Content production copy and visible FAQ text are taken from the reference. Copy for the other seven service descriptions and two collapsed FAQ answers is provisional pending supplied content. All service options currently share the source camera backdrop because no per-option art was supplied. Consultation targets /contact and its service query; contact page/form/backend remain future work. Footer social links remain empty as requested.
