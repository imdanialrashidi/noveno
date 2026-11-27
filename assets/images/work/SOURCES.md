# منابع تصاویر preview

این تصاویر screenshot صفحهٔ اصلی سایت‌های عمومیِ نمونه‌کار هستند. هر فایل با اندازهٔ 1440×900 و نسخهٔ 720×450 در همین پوشه قرار دارد.

| فایل                            | صفحهٔ منبع                                                                                 |
| ------------------------------- | ------------------------------------------------------------------------------------------ |
| `mobile-khorsandi-hero.webp`    | `mobilekhorsandi.ir` — اسکرین‌شات مالک (اکتبر ۲۰۲۶، ۱۹۲۰×۹۳۶ → کراپ ۱۶:۱۰)                 |
| `elsa-hamrah-hero.webp`         | https://elsahamrah.com/                                                                    |
| `php-ielts-house-hero.webp`     | https://phpieltshouse.ir/                                                                  |
| `isbatab-hero.webp`             | https://isbatab.ir/                                                                        |
| `study-hero.webp`               | https://study.danialrashidi.ir/                                                            |
| `gym-log-hero.webp`             | `gym-log.danialrashidi.ir` — اسکرین‌شات مالک (اکتبر ۲۰۲۶، ۱۹۲۰×۱۰۸۰ → کراپ ۱۶:۱۰ راست‌چین) |
| `kidotalks-hero.webp`           | https://kidotalks.ir/ — headless Chrome (نوامبر ۲۰۲۶، ۲۸۸۰×۱۸۰۰ → ۱۴۴۰×۹۰۰)                |
| `fastenglish-podcast-hero.webp` | https://fastenglishpodcast.ir/ — headless Chrome (نوامبر ۲۰۲۶، ۲۸۸۰×۱۸۰۰ → ۱۴۴۰×۹۰۰)       |

اسکرین‌شات‌های چهار سایت `elsahamrah.com`، `phpieltshouse.ir`، `isbatab.ir` و `study.danialrashidi.ir` از مسیر عمومی `https://image.thum.io/` با حالت wait و noanimate گرفته شده‌اند و با `scripts/refresh-portfolio-previews.sh` تازه‌سازی می‌شوند.

دو تصویر `kidotalks-hero` و `fastenglish-podcast-hero` با headless Chrome در مقیاس ۲× ثبت شده‌اند و با ffmpeg به ۱۴۴۰×۹۰۰ و ۷۲۰×۴۵۰ و WebP کیفیت ۸۲ تبدیل شده‌اند:

```bash
google-chrome-stable --headless=new --disable-gpu --hide-scrollbars \
  --force-device-scale-factor=2 --window-size=1440,900 --virtual-time-budget=15000 \
  --screenshot=/tmp/<slug>-2x.png <url>
ffmpeg -i /tmp/<slug>-2x.png -vf scale=1440:900:flags=lanczos \
  -c:v libwebp -quality 82 -compression_level 6 assets/images/work/<slug>-hero.webp
ffmpeg -i /tmp/<slug>-2x.png -vf scale=720:450:flags=lanczos \
  -c:v libwebp -quality 82 -compression_level 6 assets/images/work/<slug>-hero-800.webp
```

پس از هر تازه‌سازی، `npm run build` مانیفست تصویر را دوباره هش می‌کند و متن جایگزین در `src/data/work-previews.ts` باید با نمای جدید هم‌خوان باشد.

اگر برای استفادهٔ عمومی از تصاویر، مجوز یا سیاست برند جداگانه‌ای داری، screenshotهای خودت را جایگزین کن؛ ساختار و نام فایل‌ها را تغییر نده.
