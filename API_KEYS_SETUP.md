# 🎯 WHERE TO ADD YOUR API KEYS

## Location
Add your API keys to the `.env` file in the **root directory** of the project:

```
idea-to-event/
├── .env  ← ADD YOUR API KEYS HERE
├── .env.example
├── package.json
├── README.md
└── src/
```

## Step-by-Step Instructions

### 1. Create the .env file
If the `.env` file doesn't exist, copy from the example:
```bash
cp .env.example .env
```

Or create it manually in the root folder.

### 2. Add Your API Keys

Open `.env` in any text editor and fill in your keys:

```env
# Groq API Key (Get from: https://console.groq.com/keys)
VITE_GROQ_API_KEY=gsk_your_actual_groq_api_key_here

# OpenAI API Key (Get from: https://platform.openai.com/api-keys)
VITE_OPENAI_API_KEY=sk-your_actual_openai_api_key_here
```

### 3. How to Get the Keys

#### Groq API Key (Free!)
1. Visit: https://console.groq.com/keys
2. Sign up with Google/GitHub
3. Click "Create API Key"
4. Copy the key (starts with `gsk_`)
5. Paste it in `.env` after `VITE_GROQ_API_KEY=`

#### OpenAI API Key (Requires billing)
1. Visit: https://platform.openai.com/api-keys
2. Sign up / Log in
3. Go to Billing → Add payment method
4. Go to API Keys → Create new secret key
5. Copy the key (starts with `sk-`)
6. Paste it in `.env` after `VITE_OPENAI_API_KEY=`

### 4. Save and Restart

After adding your keys:
1. Save the `.env` file
2. If the dev server is running, stop it (Ctrl+C)
3. Start it again: `npm run dev`

## 💡 Example .env File

```env
VITE_GROQ_API_KEY=your_actual_groq_api_key_here
VITE_OPENAI_API_KEY=your_actual_openai_api_key_here
```

## ⚠️ Important Security Notes

1. **NEVER** commit `.env` to Git (it's already in `.gitignore`)
2. **NEVER** share your API keys publicly
3. **NEVER** push `.env` to GitHub
4. Keep your keys private and secure

## ✅ Verify Your Setup

After adding keys, check if they're working:

1. Start the app: `npm run dev`
2. Go to: http://localhost:5173/create
3. You should NOT see the yellow "API Keys Required" warning
4. Try generating a campaign!

## 🐛 Troubleshooting

### Still seeing "API Keys Required" warning?

**Check 1: File Location**
- `.env` must be in the root folder (same level as `package.json`)
- Not in `src/` folder!

**Check 2: Restart Server**
```bash
# Stop the server (Ctrl+C)
npm run dev  # Start again
```

**Check 3: No Extra Spaces**
```env
# ✅ Correct
VITE_GROQ_API_KEY=gsk_abc123

# ❌ Wrong (spaces before/after =)
VITE_GROQ_API_KEY = gsk_abc123
VITE_GROQ_API_KEY=gsk_abc123   
```

**Check 4: Valid Keys**
- Groq key starts with `gsk_`
- OpenAI key starts with `sk-`
- Copy the entire key (they're long!)

### Generation Still Failing?

**For Groq errors:**
- Check rate limits at https://console.groq.com
- Verify key is active
- Try regenerating the key

**For OpenAI/DALL-E errors:**
- Verify billing is set up
- Check you have credits ($5+ recommended)
- Check usage limits at https://platform.openai.com/usage

### Want to Skip Images?

To save money on DALL-E:
1. Enable "Low Bandwidth Mode" in the create page
2. This skips image generation (text-only)
3. Still generates everything else!

## 💰 Cost Information

### Groq (Text Generation)
- ✅ **FREE** tier with generous limits
- Very fast (1-3 seconds)
- Uses LLaMA 3 70B model

### OpenAI (Image Generation)
- 💰 Costs ~$0.04-0.08 per image
- High quality professional posters
- Requires billing setup

**Tip**: Start with a few test campaigns to understand costs!

## 📞 Need Help?

1. Read `QUICKSTART.md` for detailed setup
2. Check `README.md` for full documentation
3. Open an issue on GitHub
4. Check browser console (F12) for errors

---

Happy creating! 🚀
