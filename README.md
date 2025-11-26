🌟 React Accordion Component

A clean, reusable, and responsive accordion built with React.

---

🚀 English Version

📌 Overview

This project is a fully functional Accordion component built with React, using clean component structure, dynamic class names, smooth animations, and children props.

It follows modern React best practices and is great for learning or using in real projects.

---

✨ Features

🧩 Parent → Child structure

🎛️ Dynamic class names

🔻 Chevron rotation animation

📂 children props support

🎨 Smooth open/close transitions

🖼️ Using Heroicons

⚡ Clean and readable code

---

📦 Technologies

React

Heroicons

CSS

useState Hook

---

📁 Folder Structure

src/
├── components/
│ └── Accordion.jsx
├── App.jsx
└── index.css

---

🧠 How It Works

The parent component holds the open state.

Each AccordionItem receives:

id

title

open

handelOpen

children

Each item determines if it’s open using:

const isOpen = id === open;

---

▶️ Usage Example

<Accordion>
  <AccordionItem title="Example Title">
    This is the content of the accordion.
  </AccordionItem>
</Accordion>

---

🇮🇷 نسخه فارسی

📌 توضیحات کلی

این پروژه یک کامپوننت آکاردئون کامل و تمیز با ری‌اکت است که ساختارش کاملاً استاندارد و قابل استفاده در پروژه‌های واقعی است.
در این آکاردئون:

از استیت در کامپوننت والد استفاده شده

نام کلاس‌ها به صورت داینامیک تغییر می‌کند

آیکون Chevron به زیبایی می‌چرخد

از children props برای محتوای داخلی استفاده می‌شود

---

✨ ویژگی‌ها

🧩 ساختار والد و فرزند

🎛️ کلاس‌های داینامیک

🔄 انیمیشن چرخش چِورون

📂 پشتیبانی از children props

🎨 انیمیشن باز و بسته شدن نرم

🖼️ استفاده از Heroicons

📐 کد تمیز و قابل خواندن

---

📦 تکنولوژی‌ها

React

Heroicons

CSS

React Hooks (useState)

---

📁 ساختار پروژه

src/
├── components/
│ └── Accordion.jsx
├── App.jsx
└── index.css

---

🧠 طرز کار کامپوننت

وضعیت باز/بسته بودن در والد نگهداری می‌شود

هر آیتم آکاردئون مشخص می‌کند باز است یا بسته:

const isOpen = id === open;

تغییر وضعیت با کلیک روی Header انجام می‌شود

محتوای children دقیقاً داخل آکاردئون نمایش داده می‌شود

---

▶️ نحوه استفاده

<Accordion>
  <AccordionItem title="عنوان آکاردئون">
    محتوای داخلی آکاردئون
  </AccordionItem>
</Accordion>
