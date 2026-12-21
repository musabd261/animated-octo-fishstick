# Mobile Banking ERP

মোবাইল ব্যাংকিং এজেন্ট ও ব্যাংকিং অপারেশন ম্যানেজমেন্টের জন্য একটি সম্পূর্ণ ERP ওয়েব অ্যাপ্লিকেশন। বিকাশ-স্টাইলের ইন্টারফেস (গোলাপি হেডার + বাংলা সার্ভিস আইকন গ্রিড) অনুসরণ করে তৈরি।

## ফিচারসমূহ

| মডিউল | বর্ণনা |
|---|---|
| **Login** | ইউজারনেম/পাসওয়ার্ড দিয়ে লগইন, নিষ্ক্রিয় অ্যাকাউন্ট ব্লক |
| **Dashboard** | ব্যালেন্স কার্ড (দেখুন/লুকান), আজকের ক্যাশ ইন/আউট, মোট লেনদেন, সক্রিয় গ্রাহক, সার্ভিস গ্রিড, সাম্প্রতিক লেনদেন |
| **Case In (ক্যাশ ইন)** | গ্রাহকের ওয়ালেটে টাকা যোগ, লেনদেন তালিকা, প্রোফাইল ব্যালেন্স অটো-আপডেট |
| **Case Out (ক্যাশ আউট)** | ওয়ালেট থেকে টাকা উত্তোলন, ব্যালেন্স চেক, লেনদেন তালিকা |
| **Access Panel** | ইউজার যোগ/এডিট/ডিলিট, রোল (এডমিন/ম্যানেজার/এজেন্ট/ভিউয়ার), পেজ-ভিত্তিক পারমিশন, স্ট্যাটাস টগল |
| **Profiles** | গ্রাহক প্রোফাইল (নাম, মোবাইল, NID, ঠিকানা, ব্যালেন্স), সার্চ, এডিট, ডিলিট |

## চালানোর নিয়ম

কোনো সার্ভার বা বিল্ড লাগবে না — শুধু `index.html` ব্রাউজারে খুলুন:

```bash
# সরাসরি ফাইল খুলুন, অথবা:
cd mobile-banking-erp
python3 -m http.server 8080
# তারপর ব্রাউজারে: http://localhost:8080
```

## ডেমো লগইন

| ইউজারনেম | পাসওয়ার্ড | রোল |
|---|---|---|
| admin | admin123 | এডমিন (সব অ্যাক্সেস) |
| manager | 123456 | ম্যানেজার |
| agent | 123456 | এজেন্ট (Access Panel নেই) |
| viewer | 123456 | ভিউয়ার (নিষ্ক্রিয়) |

## প্রযুক্তি

- HTML5 + CSS3 + Vanilla JavaScript (কোনো ফ্রেমওয়ার্ক/ডিপেন্ডেন্সি নেই)
- ডেটা সেভ হয় ব্রাউজারের **LocalStorage**-এ (ডেমো/অফলাইন ব্যবহারের জন্য)
- সম্পূর্ণ রেসপনসিভ (মোবাইল + ডেস্কটপ)

## ফাইল স্ট্রাকচার

```
mobile-banking-erp/
├── index.html      # সব পেজের মার্কআপ + মডাল
├── css/style.css   # থিম, লেআউট, রেসপনসিভ স্টাইল
└── js/app.js       # লগইন, রাউটিং, সব মডিউলের লজিক
```

## কাস্টমাইজেশন

- **রঙ পরিবর্তন:** `css/style.css`-এর `:root`-এ `--pink` ভ্যারিয়েবল
- **সার্ভিস আইকন:** `js/app.js`-এর `SERVICES` অ্যারে
- **রিয়েল ব্যাকএন্ড লাগলে:** `js/app.js`-এ `loadData()/saveData()` ফাংশন API কল দিয়ে রিপ্লেস করুন

> ⚠️ নোট: এটি একটি ডেমো/প্রোটোটাইপ। প্রোডাকশনে ব্যবহারের আগে সার্ভার-সাইড অথেন্টিকেশন, ডেটাবেস এবং এনক্রিপশন যোগ করা আবশ্যক।

---

# Test Request ERP (test-request-erp/)

Levi Strauss & Co.-এর Global Standards ল্যাব টেস্টিং ম্যানেজমেন্ট সিস্টেমের অনুকরণে তৈরি একটি **Test Request Management ERP**। `test-request-erp/` ফোল্ডারে রয়েছে, চালাতে `test-request-erp/index.html` ব্রাউজারে খুলুন।

**ডেমো লগইন:** `admin` / `admin123`

## ফিচারসমূহ

| মডিউল | বর্ণনা |
|---|---|
| **Test Requests List** | Division/Program ড্রপডাউন, Status ফিল্টার (Draft → Expiration Alert), Due Date ও Issues ফিল্টার, সার্চ — কলাম: #, Status, Conclusion, Valid Until, Test Plan, Specification, Category, Supplier |
| **+ NEW** | Test Request (৬-ধাপ উইজার্ড) ও Schedule Import |
| **New Test Request উইজার্ড** | Division → Program → Sample → Laboratory → Testing → Documents; REQUEST/CONTACT ট্যাব; ভ্যালিডেশন সহ; SAVE AS DRAFT / NEXT / CREATE FROM PRODUCT/MATERIAL |
| **Laboratory** | Independent/Third-party, In-house, Schedule Later; Lab, Site, Service Level, Report Needed by |
| **Testing** | Full/Partial Test, Data Sheet in TRF, Related TRFs, Notes |
| **Documents** | Test Package ও Documents আপলোড (ডেমো) |
| **Detail View** | Status টাইমলাইন, সম্পূর্ণ সামারি, ওয়ার্কফ্লো অ্যাকশন (Submit → Received → Testing → Completed/Pass → Reopen), হিস্টরি |
| **Dashboard** | স্ট্যাট কার্ড, Status ব্রেকডাউন, Pass Rate, মেয়াদোত্তীর্ণ হওয়ার আগেই সতর্কতা |

**কাঠামো:** `index.html` + `css/style.css` + `js/data.js` (কনস্ট্যান্ট ও সিড ডেটা) + `js/app.js` (ভিউ ও লজিক)। ডেটা `localStorage`-এ সংরক্ষিত।
