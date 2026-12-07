# Super App

Mini app ၅ ခုကို launcher တစ်ခုထဲက ဖွင့်တဲ့ app။ Website တစ်ခု၊ repo တစ်ခု၊ live URL တစ်ခု။

```
public/                  browser ထဲ run တာ — ဘယ်သူမဆို ဖတ်လို့ရ
  index.html             launcher (icon grid) — မပြင်ရ၊ နာမည်ပဲ ပြောင်း
  apps.json              mini app စာရင်း — app အသစ်တိုင်း တစ်ကြောင်း ထည့်
  apps/
    example/             mini app ပုံစံ — copy ကူးပြီး စ
      index.html · style.css · app.js
src/                     server ပေါ်မှာ run တာ (backend, Hono)
  index.ts               /api route တွေ — ဆရာ ရေးပေးတယ်
openapi.json             backend ရဲ့ contract — AI ကို ဒါ ပေးပြီးမှ ခိုင်း
```

## တစ်ခါပဲ လုပ်ရမယ် — Setup

1. ဒီ page အပေါ်က **Use this template** → **Create a new repository**
2. Owner: **ကိုယ့် account** · Name: **`super-app`** · **Public** → **Create**
3. Clone ပြီး run:

   ```
   git clone https://github.com/<ကိုယ့်-username>/super-app.git
   cd super-app
   npm install
   npm run dev
   ```

   `http://localhost:3000` ဖွင့် → launcher ပေါ်ရမယ်။ ရပ်ရင် `Ctrl+C`။
4. `public/index.html` ထဲက `Your Name` ကို ကိုယ့်နာမည် ပြောင်း → commit → push
5. **vercel.com** → **Add New → Project** → `super-app` ကို import → **Deploy** (setting ဘာမှ မပြောင်းနဲ့)
6. ဖုန်းမှာ live URL ဖွင့် → Share → **Add to Home Screen**

## Mini app အသစ်တိုင်း

1. `public/apps/example/` ကို copy ကူး → `public/apps/<နာမည်>/` (စာလုံးသေး၊ space မပါ — `sip`, `todo`)
2. `public/apps.json` မှာ တစ်ကြောင်း ထည့်:

   ```json
   { "folder": "sip", "name": "SIP", "icon": "💰", "color": "#0e6e7e" }
   ```

   ⚠ ကြောင်း တစ်ခုနဲ့ တစ်ခုကြား comma `,` မမေ့နဲ့။ နောက်ဆုံးကြောင်းမှာ comma မထည့်နဲ့။
3. `localStorage` key တိုင်း folder နာမည်နဲ့ စ — `sip.amount`၊ `todo.items`။ Mini app အားလုံး storage တစ်ခုတည်း မျှသုံးတာမို့ တစ်ခုက တစ်ခုကို မဖျက်မိအောင်
4. Commit: `sip: first version` → push → Vercel က အလိုအလျောက် deploy → launcher မှာ icon အသစ် ပေါ်

## Backend (API)

- Route တွေ အကုန် **`openapi.json`** ထဲမှာ ရေးထားတယ်။ Browser မှာ **`/api/docs`** ဖွင့်ရင် နှိပ်ပြီး စမ်းလို့ရတယ်။
- AI ကို API ခေါ်ခိုင်းရင် **`openapi.json` ကို အရင် ဖတ်ခိုင်း**ပါ။ မဖတ်ခိုင်းရင် AI က မရှိတဲ့ route ကို မှန်းရေးတတ်တယ်။
- Mini app ကနေ ခေါ်ပုံ — `fetch('/api/hello?name=Hein')`။ Website တစ်ခုတည်းမို့ `/api` နဲ့ စရုံပဲ။
- **Secret key ကို `public/` ထဲ ဘယ်တော့မှ မထည့်ရ။** `public/` ထဲက ဟာ အကုန် public။ Key တွေက `src/` (server) ထဲမှာပဲ — `.env` (laptop) နဲ့ Vercel → Settings → Environment Variables။

## Live URL

_ဒီမှာ ကိုယ့် Vercel URL ထည့်ပါ။_
