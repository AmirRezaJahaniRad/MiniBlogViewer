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
