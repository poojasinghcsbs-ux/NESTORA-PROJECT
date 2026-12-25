# NESTORA Interview Notes

## 30-second introduction

NESTORA ek responsive real-estate discovery front-end hai jo React aur Vite se bana hai. Isme property search, filters, favourites, property details, comparison aur EMI estimate hain. Maine reusable components aur browser storage use kiya hai. Abhi listings sample data se aati hain aur search JavaScript rules se chalti hai.

## Recruiter questions

### Project ka flow kya hai?

React ka entry point App ko mount karta hai. App page sections aur shared state manage karta hai. User search kare to search utility sample properties filter karti hai aur React matching cards render karta hai.

### React aur Vite kyun?

React se reusable components aur state updates manage karna easy hota hai. Vite local development server aur production build provide karta hai.

### Search AI hai kya?

Abhi search rule-based hai. Ye city, BHK, type, budget aur kuch amenities jaise supported words samajh kar local data filter karti hai. Koi AI API connected nahi hai.

### Favourites kaise save hote hain?

Heart click par property ID React state mein update hoti hai aur localStorage mein save hoti hai. Reload par browser se IDs wapas read hoti hain.

### EMI kaise calculate hoti hai?

Loan amount ko rupees mein, annual rate ko monthly rate mein aur years ko months mein convert karte hain. Fixed-rate EMI formula apply hota hai. Zero rate par principal ko months se divide karte hain.

### Compare aur visit tools kya karte hain?

Compare mein up to three properties ke price, location, bedrooms aur area dikhte hain. Visit form reminder ko browser mein save karta hai. Agent ko message nahi jaata.

### Login aur property listing kaise work karte hain?

Ye demo interactions hain. Display name aur property drafts localStorage mein save hote hain. Real authentication, server aur publishing abhi implement nahi hain.

### Mobile aur accessibility kaise handle ki?

CSS breakpoints layout ko smaller screens ke liye adapt karte hain. Mobile menu, labelled controls, keyboard se dialog close karna aur reduced-motion preference support kiye gaye hain.

### Hero heading ka accessible animation kaise work karta hai?

Anime.js splitText words ko animate karta hai. accessible: true original heading ka screen-reader ke liye clone banata hai. Reduce Motion enabled ho to heading bina animation ke dikhti hai.

### Aage kya improve karoge?

Listing API, database, authenticated accounts, server-side validation aur real agent scheduling add karunga. Natural-language search ke liye AI integration tab add ho sakti hai.

## Files to explain

- src/App.jsx — page composition and shared state
- src/components — reusable UI and dialogs
- src/data — sample records
- src/utils/search.js — filtering logic
- src/utils/emi.js — EMI calculation
- src/hooks — local storage and animation
- src/styles — responsive styling
