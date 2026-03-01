# 🚀 Quick Start Guide

## Step 1: Get Your API Keys

### Groq API Key (Required)
1. Go to [console.groq.com](https://console.groq.com)
2. Sign up or log in
3. Navigate to "API Keys"
4. Click "Create API Key"
5. Copy your key (starts with `gsk_...`)

### OpenAI API Key (Required)
1. Go to [platform.openai.com](https://platform.openai.com)
2. Sign up or log in
3. Add billing information (required for DALL-E)
4. Navigate to "API Keys"
5. Click "Create new secret key"
6. Copy your key (starts with `sk-...`)

## Step 2: Configure Your Project

1. Open your project folder in terminal/command prompt
2. Create `.env` file from example:
   ```bash
   cp .env.example .env
   ```
   
3. Open `.env` file in any text editor and add your keys:
   ```
   VITE_GROQ_API_KEY=your_actual_groq_api_key_here
   VITE_OPENAI_API_KEY=your_actual_openai_api_key_here
   ```

4. Save the `.env` file

## Step 3: Install & Run

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

## Step 4: Start Creating! 🎉

1. Open http://localhost:5173 in your browser
2. Click "Create My Campaign"
3. Describe your event
4. Choose language and audience
5. Click "Generate Campaign"
6. Wait 10-20 seconds for AI magic ✨

## 💡 Tips

- **Save money**: Enable "Low Bandwidth Mode" to skip image generation
- **Test first**: Try with a simple prompt like "AI workshop next Sunday"
- **Multiple languages**: Switch languages to see AI adapt content culturally
- **Iterate**: Generate multiple versions to find the perfect campaign

## ⚠️ Common Issues

**"API Keys Required" warning?**
- Make sure `.env` file is in the root folder (same level as package.json)
- Restart the dev server after adding keys

**Generation fails?**
- Check browser console (F12) for error messages
- Verify API keys are copied correctly (no extra spaces)
- Ensure OpenAI billing is set up

**Slow generation?**
- First generation might take longer
- Check your internet connection
- Groq is fast (1-3s), DALL-E takes 10-15s

## 📊 What You'll Get

Each campaign includes:
- ✅ Professional AI-generated poster image
- ✅ Social media caption with hashtags
- ✅ 30-second video script
- ✅ Mini event website preview
- ✅ QR code for registrations
- ✅ AI quality & bias report

Enjoy creating amazing campaigns! 🚀
