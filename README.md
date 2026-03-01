# ZeroSkill Studio - AI-Powered Event Campaign Generator

Transform your event ideas into complete marketing campaigns in minutes! Generate professional posters, social media content, video scripts, and more using **Groq's LLaMA 3** for lightning-fast text generation and **OpenAI's DALL-E 3** for stunning poster images.

## 🚀 Features

- **AI Poster Generator**: Professional event posters created with OpenAI DALL-E 3
- **Multilingual Support**: English, Hindi, Tamil, Telugu, Bengali
- **Social Media Pack**: Captions, hashtags, ready to post
- **Reel Script Writer**: 30-second video scripts with hooks and CTAs
- **Mini Event Website**: Responsive landing page with download functionality
- **QR Signup Form**: Collect registrations via QR code
- **Team Collaboration**: Add teammates and comments
- **One-Click Downloads**: Export posters, website files, and QR codes

## 🔑 API Keys Required

This project uses two powerful AI APIs:

1. **Groq API** - Ultra-fast LLaMA 3 model for text generation
   - Get your key: [console.groq.com/keys](https://console.groq.com/keys)
   - Free tier available with generous rate limits
   - Response time: 1-3 seconds
   
2. **OpenAI API** - DALL-E 3 for professional poster image generation
   - Get your key: [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
   - High-quality poster generation with advanced AI
   - Cost: ~$0.04-0.08 per poster image

## 📋 Setup Instructions

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd idea-to-event
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure API Keys

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit the `.env` file and add your API keys:

```env
# Get your Groq API key from: https://console.groq.com/keys
VITE_GROQ_API_KEY=gsk_your_groq_api_key_here

# Get your OpenAI API key from: https://platform.openai.com/api-keys
VITE_OPENAI_API_KEY=sk-your_openai_api_key_here
```

**⚠️ Important**: 
- Never commit your `.env` file to git (it's already in `.gitignore`)
- Keep your API keys secret and secure
- The `.env` file must be in the root directory for Vite to load it

### 4. Run the development server

```bash
npm run dev
```

The app will open at `http://localhost:5173`

## 🎯 How to Use

1. **Enter Your Event Idea**: Type or speak your event description
2. **Choose Language**: Select from English, Hindi, Tamil, Telugu, or Bengali
3. **Select Audience**: Pick your target audience (School Students, College Freshers, Teachers)
4. **Generate**: Click "Generate Campaign" and wait 10-20 seconds
5. **Review & Edit**: Explore poster, social media content, scripts, and more
6. **Download & Share**: Export your campaign materials

## 🛠️ Technology Stack

- **Frontend**: React + TypeScript + Vite
- **UI**: Tailwind CSS + shadcn/ui components
- **Animation**: Framer Motion
- **AI APIs**: 
  - Groq SDK (LLaMA 3 for text generation)
  - OpenAI SDK (DALL-E 3 for image generation)
- **State Management**: React hooks
- **Routing**: React Router

## 📂 Project Structure

```
idea-to-event/
├── src/
│   ├── components/     # Reusable UI components
│   │   └── ui/        # shadcn/ui components
│   ├── pages/         # Page components
│   │   ├── Index.tsx  # Landing page
│   │   └── Create.tsx # Campaign creation page
│   ├── lib/
│   │   ├── api.ts     # API integration (Groq + OpenAI)
│   │   └── utils.ts   # Utility functions
│   └── App.tsx        # Main app component
├── .env               # Your API keys (not in git)
├── .env.example       # Example env file
└── package.json       # Dependencies
```

## 💰 API Costs

### Groq (LLaMA 3)
- **Free tier**: Generous rate limits
- **Cost**: Very affordable, often free for moderate use
- **Speed**: Extremely fast responses (1-3 seconds)

### OpenAI (DALL-E 3)
- **Cost**: ~$0.04 per 1024×1024 image, ~$0.08 per 1024×1792 image
- **Quality**: Professional, high-quality poster images
- **Tip**: Enable "Low Bandwidth Mode" to skip image generation and save costs

## 🔧 Configuration Options

### Low Bandwidth Mode
- Skips DALL-E image generation
- Uses gradient background instead
- Saves API costs

### Privacy Mode
- Currently a UI placeholder for future features
- Planned: On-device processing for sensitive data

## 🚀 Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## 📝 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_GROQ_API_KEY` | Yes | Groq API key for text generation |
| `VITE_OPENAI_API_KEY` | Yes | OpenAI API key for DALL-E images |

## 🐛 Troubleshooting

### "API Keys Required" Warning
- Make sure your `.env` file exists in the root directory
- Check that your API keys are correctly formatted
- Restart the dev server after adding keys (`Ctrl+C` then `npm run dev`)

### CORS Errors
- Both APIs are configured with `dangerouslyAllowBrowser: true` for client-side usage
- For production, consider using a backend proxy to hide API keys

### Image Generation Fails
- Check your OpenAI account has billing enabled
- Verify you have credits available
- Enable "Low Bandwidth Mode" to skip image generation

### Text Generation Fails
- Verify your Groq API key is valid
- Check rate limits on Groq console
- Ensure you have internet connectivity

## 🔒 Security Notes

- **Never commit API keys** to version control
- Consider using a backend API to proxy requests in production
- The current implementation uses client-side API calls (suitable for demos/prototypes)
- For production, implement proper API key management and rate limiting

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Verify your API keys are correct
3. Check the browser console for error messages
4. Open an issue on GitHub

---

Built with ❤️ for students and event organizers
