# 🎨 Project Architecture & API Flow

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     ZeroSkill Studio                        │
│                  Event Campaign Generator                   │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                     User Interface                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ Landing Page │→ │ Create Page  │→ │ Output Page  │     │
│  │  (Index.tsx) │  │ (Create.tsx) │  │  (Results)   │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    API Integration Layer                    │
│                      (src/lib/api.ts)                       │
└─────────────────────────────────────────────────────────────┘
                    │                    │
         ┌──────────┴──────────┐        │
         ▼                     ▼        ▼
┌──────────────────┐  ┌──────────────────────┐
│   Groq API       │  │    OpenAI API        │
│  (Text Gen)      │  │   (Image Gen)        │
│                  │  │                      │
│ ⚡ LLaMA 3 70B   │  │ 🎨 DALL-E 3         │
│ Fast & Free      │  │ Professional Images  │
└──────────────────┘  └──────────────────────┘
```

## Generation Flow

```
User Input
   │
   ├─ Event Description: "AI workshop next Sunday"
   ├─ Language: English, Hindi, Tamil, Telugu, Bengali
   └─ Audience: School/College/Teachers
   │
   ▼
┌─────────────────────────────────────────────┐
│ Step 1: Text Generation (Groq LLaMA 3)     │
├─────────────────────────────────────────────┤
│ Input: User prompt + language + audience   │
│ Output:                                     │
│  • Poster title, date, venue               │
│  • Social media caption                    │
│  • Hashtags (5+)                           │
│  • 30-sec video script                     │
│  • Event description                       │
│ Time: ~1-3 seconds                         │
└─────────────────────────────────────────────┘
   │
   ▼
┌─────────────────────────────────────────────┐
│ Step 2: Image Generation (DALL-E 3)        │
├─────────────────────────────────────────────┤
│ Input: Title + description + audience      │
│ Output: Professional poster image          │
│ Size: 1024x1792 (vertical poster)         │
│ Time: ~10-15 seconds                       │
│ Cost: ~$0.08 per image                     │
└─────────────────────────────────────────────┘
   │
   ▼
┌─────────────────────────────────────────────┐
│ Step 3: Render Campaign Materials          │
├─────────────────────────────────────────────┤
│ • Poster (with AI image)                   │
│ • Social Media Content                     │
│ • Video Script                             │
│ • Mini Website Preview                     │
│ • QR Code for Registration                 │
│ • AI Quality Report                        │
└─────────────────────────────────────────────┘
```

## File Structure

```
idea-to-event/
│
├── 📄 Configuration Files
│   ├── .env                    ← YOUR API KEYS GO HERE!
│   ├── .env.example           ← Template for API keys
│   ├── package.json           ← Dependencies
│   ├── tsconfig.json          ← TypeScript config
│   ├── vite.config.ts         ← Vite bundler config
│   └── tailwind.config.ts     ← Styling config
│
├── 📚 Documentation
│   ├── README.md              ← Full documentation
│   ├── QUICKSTART.md          ← Quick setup guide
│   ├── API_KEYS_SETUP.md      ← Where to add API keys
│   └── ARCHITECTURE.md        ← This file!
│
├── 📁 src/
│   ├── 📄 main.tsx            ← App entry point
│   ├── 📄 App.tsx             ← Main app component
│   │
│   ├── 📁 pages/              ← Page components
│   │   ├── Index.tsx          ← Landing page
│   │   ├── Create.tsx         ← Campaign creator (MAIN)
│   │   └── NotFound.tsx       ← 404 page
│   │
│   ├── 📁 lib/                ← Utility functions
│   │   ├── api.ts             ← API INTEGRATION (Groq + OpenAI)
│   │   └── utils.ts           ← Helper functions
│   │
│   ├── 📁 components/         ← Reusable components
│   │   └── ui/                ← UI components (shadcn)
│   │
│   └── 📁 hooks/              ← React hooks
│
└── 📁 dist/                   ← Built files (after npm run build)
```

## API Integration Details

### 1. Groq API (Text Generation)

**Model**: `llama3-70b-8192`
- Fast inference (~1-3 seconds)
- 70 billion parameters
- 8192 token context window

**Pricing**: FREE tier with generous limits

**Configuration** (in `src/lib/api.ts`):
```typescript
const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true
});
```

**API Call**:
```typescript
await groq.chat.completions.create({
  messages: [system_prompt, user_prompt],
  model: 'llama3-70b-8192',
  temperature: 0.7,
  max_tokens: 2000,
  response_format: { type: 'json_object' }
});
```

### 2. OpenAI API (Image Generation)

**Model**: `dall-e-3`
- High quality images
- Text-to-image generation
- Professional poster quality

**Pricing**: ~$0.04-0.08 per image

**Configuration** (in `src/lib/api.ts`):
```typescript
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true
});
```

**API Call**:
```typescript
await openai.images.generate({
  model: 'dall-e-3',
  prompt: image_description,
  size: '1024x1792',
  quality: 'standard',
  style: 'vivid'
});
```

## Data Flow

### Input Data Structure
```typescript
{
  prompt: string,           // e.g., "AI workshop next Sunday"
  language: string,         // e.g., "en", "hi", "ta", "te", "bn"
  audience: string,         // e.g., "College Freshers"
  lowBandwidth: boolean,    // Skip image generation?
  privacyMode: boolean      // Future feature
}
```

### Output Data Structure
```typescript
interface CampaignData {
  posterTitle: string;      // "AI Workshop 2026"
  posterDate: string;       // "Sunday, March 15, 2026"
  posterVenue: string;      // "Main Auditorium"
  caption: string;          // Social media caption
  hashtags: string[];       // ["#AI", "#Workshop", ...]
  script: string;           // Video script with HOOK/BODY/CTA
  eventDesc: string;        // Brief description
  posterImageUrl?: string;  // DALL-E generated image URL
}
```

## Features by Tab

```
┌─────────────────────────────────────────────────┐
│ 📊 Poster Tab                                   │
│  • AI-generated poster image                   │
│  • Editable title, date, venue                 │
│  • Download button                             │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ 📱 Social Media Tab                             │
│  • Instagram-ready caption                     │
│  • 5+ relevant hashtags                        │
│  • Copy to clipboard                           │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ 🎬 Reel Script Tab                              │
│  • 30-second video script                      │
│  • HOOK → BODY → CTA structure                 │
│  • AI voice preview (coming soon)              │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ 🌐 Website Tab                                  │
│  • Mini landing page preview                   │
│  • Event details display                       │
│  • Registration form mockup                    │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ 📱 QR Code Tab                                  │
│  • QR code for easy registration               │
│  • Registration form                           │
│  • Download QR code                            │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ 🛡️ AI Report Tab                                │
│  • Bias score                                  │
│  • Safety score                                │
│  • Cultural sensitivity                        │
│  • Attribution notice                          │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ 👥 Team Tab                                     │
│  • Add team members                            │
│  • Collaboration features                      │
│  • Comment system                              │
└─────────────────────────────────────────────────┘
```

## Multilingual Support

The system supports 5 languages:

```
English (en)  → Native English speakers
Hindi (hi)    → हिन्दी भाषी (North India)
Tamil (ta)    → தமிழ் மொழி (Tamil Nadu)
Telugu (te)   → తెలుగు భాష (Andhra Pradesh, Telangana)
Bengali (bn)  → বাংলা ভাষা (West Bengal, Bangladesh)
```

### How It Works:
1. User selects language
2. Groq LLaMA 3 generates content in that language
3. Cultural context and tone adapted automatically
4. Hashtags and social content localized

## Performance Metrics

```
┌──────────────────────┬───────────┬──────────┐
│ Operation            │ Time      │ Cost     │
├──────────────────────┼───────────┼──────────┤
│ Text Generation      │ 1-3s      │ Free     │
│ (Groq LLaMA 3)       │           │          │
├──────────────────────┼───────────┼──────────┤
│ Image Generation     │ 10-15s    │ ~$0.08   │
│ (DALL-E 3)           │           │          │
├──────────────────────┼───────────┼──────────┤
│ Total Campaign       │ 12-18s    │ ~$0.08   │
│ Generation           │           │          │
└──────────────────────┴───────────┴──────────┘
```

## Security Considerations

### ⚠️ Current Implementation (Prototype)
- API keys in client-side code
- Direct API calls from browser
- Suitable for: demos, prototypes, personal use

### ✅ Production Recommendations
1. Move API calls to backend server
2. Implement API key rotation
3. Add rate limiting per user
4. Use environment-specific keys
5. Monitor API usage and costs
6. Implement user authentication
7. Add request validation

## Environment Variables

```env
# Required for operation
VITE_GROQ_API_KEY=gsk_...     # Groq API key
VITE_OPENAI_API_KEY=sk-...    # OpenAI API key
```

**Why VITE_ prefix?**
Vite only exposes environment variables that start with `VITE_` to the client-side code. This is a safety feature.

## Technologies Used

```
┌─────────────────────────────────────────────────┐
│ Frontend Framework                              │
│  • React 18.3 (UI library)                     │
│  • TypeScript (Type safety)                    │
│  • Vite (Build tool)                           │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ UI & Styling                                    │
│  • Tailwind CSS (Utility-first CSS)            │
│  • shadcn/ui (Component library)               │
│  • Framer Motion (Animations)                  │
│  • Lucide React (Icons)                        │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ AI & APIs                                       │
│  • Groq SDK (Text generation)                  │
│  • OpenAI SDK (Image generation)               │
│  • LLaMA 3 70B (Language model)                │
│  • DALL-E 3 (Image model)                      │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ Other Libraries                                 │
│  • React Router (Navigation)                   │
│  • React Query (Data fetching)                 │
│  • QRCode.react (QR generation)                │
│  • Sonner (Toast notifications)                │
└─────────────────────────────────────────────────┘
```

## Future Enhancements

### Planned Features
- [ ] Real-time collaboration
- [ ] Export to PDF/PNG
- [ ] More languages (Kannada, Malayalam, etc.)
- [ ] Video generation (not just script)
- [ ] A/B testing for campaigns
- [ ] Analytics dashboard
- [ ] Template library
- [ ] Custom branding
- [ ] Batch campaign generation

### Technical Improvements
- [ ] Backend API proxy
- [ ] User authentication
- [ ] Database for saving campaigns
- [ ] Payment integration
- [ ] Rate limiting
- [ ] Error reporting
- [ ] Usage analytics

---

Built with ❤️ using modern AI technologies
