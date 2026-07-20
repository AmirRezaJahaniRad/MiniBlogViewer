# Samian — Post Viewer

یک اپلیکیشن React برای نمایش پست‌ها و کامنت‌های آن‌ها از طریق DummyJSON API.

---

## راه‌اندازی

```bash
npm install
cp .env.sample .env
npm start
```

اپ روی [http://localhost:3000](http://localhost:3000) اجرا می‌شود.

---

## ساختار پروژه

```
src/
├── App.jsx               # root component
├── posts.jsx             # لیست پست‌ها
├── post.jsx              # کارت هر پست
├── post-comments.jsx     # لیست کامنت‌های یک پست
├── post-comment-card.jsx # کارت هر کامنت
├── api.js                # توابع fetch
└── endpoints.js          # آدرس endpoint ها
```

## وظیفه

کد این پروژه را بررسی کن. هر چیزی که به نظرت باید بهتر باشد را پیدا کن و رفع کن.

## موارد انجام شده

1- تغییر وضعیت کامل پروژه از Js به Ts برای پیاده سازی TypeChecking و پرهیز از اشتباه تایپی
2- تعریف تایپ ها به صورت مشخض طبق response
2- تغییر ساختار پروژه و پوشه بندی
3- rename کردن بعضی اسم ها
4- اضافه کردن tailwind به پروژه برای تسریع استفاده از استایل ها و responsive
5- استفاده از framer motion برای انیمیشن ها
6- پیاده سازی و کانفیگ react query و مدیریت cache برای بهینه سازی performance
7- اتصال بخش های مختلف به هم post => comments (Which Post?) => User

## مواردی که می شد انجام بشه به دلیل محدودیت زمان

1- اضافه کردن pagination درخواست ها و مدیریت توی ui ux به دلیل حجم زیاد داده به عنوان مثال در getUsers
2- بروزرسانی ورژن پروژه به اخرین ورژن برای پشتیبانی از مواردی مثل tailwind v4 (غیر ضروری)
3- ارتباط و ایجاد هماهنگی بیشتر بین relation های user - comment - posts
4- تعریف تایپ ResponseApi به صورت generic به دلیل وجود pattern ثابت در پاسخ ها
5- اضافه کردن metatag ها و seo به وبلاگ
