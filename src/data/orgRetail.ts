export type Organization = { id: string; name: string; kind: string; url: string; fit: string };
export type OrganizationCategory = { id: string; label: string; keywords: string[]; services: string[]; organizations: Organization[] };

export const RETAIL_CATEGORY: OrganizationCategory = {
  "id": "retail",
  "label": "فروشگاه و خرده‌فروشی",
  "keywords": [
    "فروشگاه",
    "لباس",
    "پوشاک",
    "خرده",
    "سوپرمارکت",
    "هایپر",
    "محصول",
    "خرید",
    "shop",
    "store",
    "retail",
    "fashion"
  ],
  "services": [
    "باشگاه مشتریان و اعتبار خرید سازمانی",
    "ثبت سفارش عمده و پیگیری تحویل شعب",
    "کاتالوگ محصولات و جست‌وجوی موجودی",
    "سامانهٔ پیشنهاد همکاری و ثبت تأمین‌کننده"
  ],
  "organizations": [
    {
      "id": "refah",
      "name": "فروشگاه‌های زنجیره‌ای رفاه",
      "kind": "خرده‌فروشی زنجیره‌ای",
      "url": "https://refah.ir/",
      "fit": "برای پیشنهاد فروش سازمانی، باشگاه مشتریان و ارتباط با شعب."
    },
    {
      "id": "ofogh-koorosh",
      "name": "فروشگاه‌های زنجیره‌ای افق کوروش",
      "kind": "خرده‌فروشی زنجیره‌ای",
      "url": "https://okcs.com/",
      "fit": "برای خدمات شعب، تامین‌کنندگان و تجربهٔ خرید مشتری."
    },
    {
      "id": "janbo",
      "name": "فروشگاه‌های زنجیره‌ای جانبو",
      "kind": "خرده‌فروشی زنجیره‌ای",
      "url": "https://canbo.ir/",
      "fit": "برای کارت هدیهٔ سازمانی، سفارش و ارتباط با شبکهٔ شعب."
    },
    {
      "id": "hyperme",
      "name": "هایپرمی",
      "kind": "خرده‌فروشی آنلاین",
      "url": "https://www.hyperme.ir/",
      "fit": "برای بهبود سفارش آنلاین، اطلاع‌رسانی موجودی و وفاداری مشتری."
    },
    {
      "id": "shahrvand",
      "name": "فروشگاه‌های زنجیره‌ای شهروند",
      "kind": "خرده‌فروشی زنجیره‌ای",
      "url": "https://shahrvand.ir/",
      "fit": "برای پیشنهاد خدمات فروش آنلاین و ارتباط با مشتریان شعب."
    }
  ]
};
