# eBizRec (Ethio-Suggestion) - React Native Mobile App

> **የኢትዮጵያ የስራ ፈጠራና ማኑፋክቸሪንግ መሪ** (Ethiopian Localized Business Discovery & Entrepreneurial Enablement Mobile App)

This mobile app is built strictly according to the **eBizRec Complete System Specification & Mobile App Blueprint**. It provides Ethiopian entrepreneurs and SME founders with verified manufacturing opportunities, YouTube video demonstrations, verbatim Amharic business guides, and regional microfinance resources.

---

## 📱 Mobile Architecture & Tech Stack

- **Framework**: React Native with Expo SDK 52 (TypeScript)
- **Navigation**: React Navigation Native Stack & Bottom Tabs
- **Design System & Theme**:
  - **Primary Navy**: `#14365c`
  - **Accent Gold**: `#d98b0f`
  - **Surface Light**: `#f8fafc` / `#ffffff`
  - **Border Soft**: `#e2e8f0` (slate-200)
  - **Primary Language**: Amharic (አማርኛ)
  - **Default Currency**: Ethiopian Birr (ETB / ብር)
- **Video Player**: Embedded YouTube WebView & native launcher
- **Offline Storage**: `@react-native-async-storage/async-storage` for offline reading progress & business bookmarks
- **Deep Linking**: `ethiosuggestion://businesses/:id`

---

## 🌟 Implemented Features & Screens

### 1. መነሻ (Home Screen)
- **Hero Banner**: "ምርጥ በትንሽ ካፒታል የሚጀመሩ ትርፋማ ንግዶች ይመልከቱ"
- **Search Dock**: Real-time keyword filter input with "ፈልግ" submission
- **Category Chips**: Horizontal carousel of Ethiopian manufacturing categories
- **3-Step Guide Fast Track**: Quick-access banner to startup guides
- **Featured Manufacturing Cards**: Video thumbnail preview, capital badge, and city tags
- **Economic & Policy News**: Updates on Ethiopian lease financing and trade incentives

### 2. ማውጫ (Directory / Explorer Screen)
- **City Filter Bottom Sheet**: Filter by major Ethiopian cities (*Addis Ababa, Hawassa, Adama, Bahir Dar, Dire Dawa, Bishoftu, Mekelle, Jimma, Gondar*)
- **Category Filter Chips**: Filter by Food Processing, Metal & Construction, Paper & Packaging, Textiles, Plastics & Chemicals
- **Card Layout**: Business Name, Category pill, Capital estimate badge (ETB), Bookmark button, and "Watch Video" CTA
- **Search & Reset**: Real-time query execution

### 3. የማምረቻ ዝርዝር (Business Detail Screen)
- **Embedded Video Demonstration**: YouTube video player with fullscreen support & external app fallback
- **Direct Phone Dialer**: `tel:+251...` 1-tap call button
- **Capital Breakdown**: Min/Max capital + 20% equity / 80% lease financing estimation
- **Machinery Specification Table**: Complete list of machinery with technical specs & estimated costs
- **Raw Materials Checklist**: Required inputs & local sourcing
- **Step-by-Step Starting Guide**: Sequential roadmap from licensing to trial runs
- **Bookmark & Native Share**: Share business specs via SMS/Telegram/WhatsApp

### 4. መመሪያዎች (Guided Knowledge Base Screen & Reader)
All 4 comprehensive Amharic business guides bundled with offline reading:
1. **የቢዝነስ ፕላን ዝግጅት መመሪያ (Business Plan Preparation)**: Executive Summary, Pre-production steps, Monthly OPEX table, Risk mitigation, 80/20 loan-to-equity financing structure.
2. **አዲስ ንግድ የማስጀመር መመሪያ (Starting a Business)**: Feasibility study, MOTRI registration, TIN tax registration, environmental & municipal permits.
3. **የምርት ሂደትና የጥራት ክትትል (Production Process Tracking)**: Workflow, SMART KPIs (daily yield, scrap rate <3%, uptime), Ethiopian Standards Agency (ESA) certification.
4. **የደንበኞች ማግኛና የማስተዋወቅ ዘዴዎች (Customer Acquisition)**: Ideal Customer Profile (ICP), wholesale return policies, low-cost Telegram/TikTok marketing.
- Cyclical "Next Guide" navigation
- Offline bookmarking & read status tracking

### 5. ተቋማትና ፋይናንስ (Institutional Resource Directory Screen)
- **Microfinance Directory**: Dial-ready contact list of Ethiopian MFIs (*Nisir, DBE, Peace, Wasasa, Addis Credit & Saving, Harbu*) with branch addresses and equity requirements
- **Lease Financing Guide**: 80/20 DBE capital goods leasing rules
- **Commercial Laws & Tax Summary**: Proclamation 1243/2013 (Commercial Code), Proclamation 807/2005 (Lease Financing), Proclamation 979/2008 (Income Tax & VAT)

### 6. ስለ እኛና የተቀመጡ (About & Saved Screen)
- Platform mission & overview
- Saved / Bookmarked businesses list
- Inquiry & support contact form
- Direct hotline button

---

## 📋 The 12 Core Whitelisted Manufacturing Businesses Included

1. **ቡና ቆልቶ ወደ ገብያ ማወጣት** (Coffee Roasting & Packaging)
2. **የሎሊፖፕ ማምረቻ ንግድ** (Lollipop / Candy Manufacturing)
3. **ኤንቨሎፕ ወይም ፖስታን የማምረት** (Envelope & Paper Bag Making)
4. **የቲማቲም ድልህ ማምረት ንግድ** (Tomato Paste Processing)
5. **የሚስማር ማምረቻ ማሽኖች** (Wire Nail Making Machinery)
6. **ብሎኬት ማምረት ንግድ** (Concrete Hollow Block Manufacturing)
7. **የካልሲ የማምረት ንግድ** (Socks Knitting & Textile Finishing)
8. **የተፈጨ ድንጋይ ማምረቻ ንግድ** (Stone Crushing & Aggregate Production)
9. **የፕላስቲክ ጀሪካኖች ማምረቻ** (Plastic Jerrycan Blow Molding)
10. **የሻማ ማምረቻ ንግድ** (Candle Molding & Packing)
11. **ጥልፍ ማምረት ንግድ** (Computerized Embroidery on Habesha Dresses & Uniforms)
12. **ሶፍት የማምረቻ ስራ ንግድ** (Facial & Toilet Tissue Paper Converting)

---

## 🚀 How to Run the App

### 1. Start the Expo Development Server
```bash
npx expo start
```

### 2. Run on Android Emulator or Physical Device
- Press `a` in the terminal to launch the Android emulator.
- Or scan the QR code using the **Expo Go** app on your Android phone.

### 3. Run on iOS Simulator or Device
- Press `i` in the terminal for iOS Simulator.
- Or scan the QR code using the Camera app on your iPhone.

### 4. Run on Web
```bash
npx expo start --web
```

