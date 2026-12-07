# Capybara Learns 🦫

A friendly educational website that lets visitors discover fun facts about capybaras and enjoy high-quality photos of them.  
Facts come from a dedicated public API. Photos come from the **Unsplash API** (with automatic fallback).

---

## Features

- Homepage introduction with key facts about capybaras
- **Random Fact** button – live data from the Capybara API
- **Photo section** powered by the Unsplash API (random high-quality capybara photos + proper photographer credit)
- “Load More Facts” grid
- Loading states and error handling
- Fully responsive design (mobile, tablet, desktop)
- Graceful fallback: if no Unsplash key is provided, photos still work using the keyless Capybara API

---

## Technologies Used

| Technology              | Purpose                                      |
|-------------------------|----------------------------------------------|
| HTML5                   | Semantic structure                           |
| CSS3                    | Responsive layout, custom properties         |
| Vanilla JavaScript      | Fetch API, async/await, DOM updates          |
| [api.capy.lol](https://capy.lol) | Live capybara facts                    |
| [Unsplash API](https://unsplash.com/developers) | High-quality photos + attribution |

---

## Getting an Unsplash Access Key (free, 1 minute)

1. Go to [https://unsplash.com/developers](https://unsplash.com/developers)
2. Sign in / create a free account
3. Click **New Application** → accept the terms
4. Give it any name (e.g. “Capybara Learns”)
5. Copy the **Access Key**
6. Open `script.js` and paste it here:

```js
const UNSPLASH_ACCESS_KEY = 'paste_your_key_here';
```

That’s it! The site will now use beautiful Unsplash photos and automatically show the required photographer credit.

> Demo mode gives you 50 requests per hour — more than enough for this project.  
> You can later apply for Production (1,000/hour) if needed.

---

## Project Structure

```
capybara-learns/
├── index.html
├── styles.css
├── script.js
└── README.md
```

---

## How to Run Locally

```bash
# Option 1 – just open the file
open index.html

# Option 2 – recommended (avoids some browser restrictions)
python -m http.server 8000
# then visit http://localhost:8000
```

---

## Deployment

### Fastest way (Netlify Drop)
1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag the whole `capybara-learns` folder onto the page
3. You instantly get a public live URL

### GitHub Pages
1. Create a new repository
2. Upload the files
3. Settings → Pages → Deploy from the `main` branch

---

## API Notes

**Facts** – `https://api.capy.lol/v1/fact` and `/facts`  
No key required.

**Photos** – Unsplash  
`GET /photos/random?query=capybara`  
Requires Access Key in the `Authorization: Client-ID ...` header.  
The code correctly credits the photographer and links back to Unsplash (required by their guidelines).

If the Unsplash key is missing or invalid, the site automatically falls back to the excellent keyless Capybara photo API so everything still works.

---

## Credits

- Capybara facts: [api.capy.lol](https://capy.lol) / [looskie/capybara-api](https://github.com/looskie/capybara-api)
- Photos: [Unsplash](https://unsplash.com) (when key is provided)
- Built as a student project demonstrating the Fetch API, dynamic content, and responsive design.

Enjoy the chillest rodent on the internet! 🌿🦫
