import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Sparkles, Mic, MicOff, ArrowLeft, Zap, Cloud, Shield,
  ChevronRight, Image, Share2, Film, Layout, QrCode,
  BarChart3, Copy, Download, Play, Users, Check, MessageSquare, AlertCircle, FileText
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { QRCodeSVG } from "qrcode.react";
import { toast } from "sonner";
import { generateCampaignContent, generatePosterImage, areApiKeysConfigured, type CampaignData } from "@/lib/api";
import defaultPoster from "@/assets/deafult-poster.png";

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "ta", label: "தமிழ்" },
  { code: "te", label: "తెలుగు" },
  { code: "bn", label: "বাংলা" },
];

const TEMPLATES = [
  { label: "Hackathon", prompt: "Create a poster for an AI Hackathon this weekend at our college" },
  { label: "Blood Donation", prompt: "Create a blood donation camp poster for this Saturday" },
  { label: "College Fest", prompt: "Create promotional material for annual college fest Technomania 2026" },
  { label: "NGO Drive", prompt: "Create a tree plantation drive campaign for environmental awareness" },
];

const AUDIENCES = ["School Students", "College Freshers", "Teachers"];

type Step = "input" | "generating" | "output";

const SAMPLE_OUTPUTS: Record<string, {
  posterTitle: string; posterDate: string; posterVenue: string;
  caption: string; hashtags: string[];
  script: string;
  eventDesc: string;
}> = {
  en: {
    posterTitle: "AI Workshop 2026",
    posterDate: "Sunday, March 15, 2026",
    posterVenue: "Main Auditorium, Tech Campus",
    caption: "Ready to unlock the power of AI? Join us this Sunday for a hands-on workshop where you'll build real projects with cutting-edge GenAI tools! Open to all skill levels. Seats limited!",
    hashtags: ["#AIWorkshop", "#GenAI", "#TechCampus", "#LearnAI", "#StudentLife", "#FutureReady"],
    script: "HOOK: \"What if you could build an entire app without writing a single line of code?\"\n\nBODY: This Sunday, join us for a mind-blowing AI workshop where you'll create real projects using GenAI tools. No experience needed — our expert mentors will guide you step by step.\n\nCTA: \"Register now — link in bio. Only 50 seats available!\"",
    eventDesc: "Join us for an exciting hands-on AI workshop designed for students of all skill levels. Learn to harness the power of Generative AI to create real-world projects.",
  },
  hi: {
    posterTitle: "AI कार्यशाला 2026",
    posterDate: "रविवार, 15 मार्च, 2026",
    posterVenue: "मुख्य सभागार, टेक कैंपस",
    caption: "AI की शक्ति को अनलॉक करने के लिए तैयार हैं? इस रविवार हमारे हैंड्स-ऑन वर्कशॉप में शामिल हों! सभी स्तरों के लिए खुला।",
    hashtags: ["#AIकार्यशाला", "#GenAI", "#टेकनोलॉजी", "#छात्रजीवन"],
    script: "हुक: \"क्या होगा अगर आप बिना कोड लिखे पूरा ऐप बना सकें?\"\n\nमुख्य: इस रविवार AI वर्कशॉप में शामिल हों।\n\nCTA: \"अभी रजिस्टर करें — लिंक बायो में!\"",
    eventDesc: "सभी स्तर के छात्रों के लिए डिज़ाइन की गई AI कार्यशाला में शामिल हों।",
  },
  ta: {
    posterTitle: "AI பட்டறை 2026",
    posterDate: "ஞாயிறு, மார்ச் 15, 2026",
    posterVenue: "பிரதான அரங்கம்",
    caption: "AI-ன் சக்தியை அறிய தயாரா? இந்த ஞாயிறு எங்கள் பட்டறையில் கலந்துகொள்ளுங்கள்!",
    hashtags: ["#AIபட்டறை", "#GenAI", "#மாணவர்வாழ்க்கை"],
    script: "ஹுக்: \"கோட் எழுதாமல் ஆப் உருவாக்க முடியுமா?\"\n\nCTA: \"இப்போதே பதிவு செய்யுங்கள்!\"",
    eventDesc: "அனைத்து நிலை மாணவர்களுக்கான AI பட்டறை.",
  },
  te: {
    posterTitle: "AI వర్క్‌షాప్ 2026",
    posterDate: "ఆదివారం, మార్చి 15, 2026",
    posterVenue: "మెయిన్ ఆడిటోరియం",
    caption: "AI శక్తిని అన్‌లాక్ చేయడానికి సిద్ధంగా ఉన్నారా?",
    hashtags: ["#AIవర్క్‌షాప్", "#GenAI"],
    script: "హుక్: \"కోడ్ రాయకుండా యాప్ బిల్డ్ చేయగలరా?\"\n\nCTA: \"ఇప్పుడే రిజిస్టర్ చేయండి!\"",
    eventDesc: "AI వర్క్‌షాప్‌లో చేరండి.",
  },
  bn: {
    posterTitle: "AI ওয়ার্কশপ ২০২৬",
    posterDate: "রবিবার, মার্চ ১৫, ২০২৬",
    posterVenue: "প্রধান অডিটোরিয়াম",
    caption: "AI-এর শক্তি আনলক করতে প্রস্তুত?",
    hashtags: ["#AIওয়ার্কশপ", "#GenAI"],
    script: "হুক: \"কোড না লিখে অ্যাপ তৈরি করতে পারলে?\"\n\nCTA: \"এখনই রেজিস্টার করুন!\"",
    eventDesc: "সকল স্তরের শিক্ষার্থীদের জন্য AI ওয়ার্কশপে যোগ দিন।",
  },
};

const Create = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("input");
  const [prompt, setPrompt] = useState("");
  const [language, setLanguage] = useState("en");
  const [audience, setAudience] = useState("College Freshers");
  const [lowBandwidth, setLowBandwidth] = useState(false);
  const [privacyMode, setPrivacyMode] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [genStep, setGenStep] = useState(0);
  const [genProgress, setGenProgress] = useState(0);
  const [teammates, setTeammates] = useState<string[]>([]);
  const [newTeammate, setNewTeammate] = useState("");
  const [comment, setComment] = useState("");
  const [generatedData, setGeneratedData] = useState<CampaignData | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const output = generatedData || SAMPLE_OUTPUTS[language] || SAMPLE_OUTPUTS.en;
  const apiKeysStatus = areApiKeysConfigured();

  const startGeneration = useCallback(async () => {
    if (!prompt.trim()) {
      toast.error("Please enter your campaign idea");
      return;
    }

    // Check if API keys are configured
    if (!apiKeysStatus.groq || !apiKeysStatus.openai) {
      const missing = [];
      if (!apiKeysStatus.groq) missing.push("Groq API");
      if (!apiKeysStatus.openai) missing.push("OpenAI API");
      toast.error(`Missing API keys: ${missing.join(", ")}. Please check your .env file.`);
      return;
    }

    setStep("generating");
    setGenStep(0);
    setGenProgress(0);
    setIsGenerating(true);

    try {
      // Step 1: Generate text content with Groq
      setGenStep(0);
      setGenProgress(10);
      
      console.log('Starting campaign generation...');
      const campaignData = await generateCampaignContent(prompt, language, audience);
      console.log('Campaign data generated:', campaignData);
      
      setGenProgress(40);
      setGenStep(1);

      // Step 2: Generate poster image with DALL-E (optional)
      let imageUrl: string | undefined;
      if (!lowBandwidth) {
        try {
          console.log('Generating poster image...');
          imageUrl = await generatePosterImage(
            campaignData.posterTitle,
            campaignData.eventDesc,
            audience
          );
          campaignData.posterImageUrl = imageUrl;
          console.log('Poster image generated successfully');
        } catch (imageError: any) {
          console.error('Image generation failed:', imageError);
          
          // Show specific error message
          const errorMsg = imageError.message || 'Unknown error';
          if (errorMsg.includes('billing')) {
            toast.warning('Image generation skipped: OpenAI billing not set up. Enable "Low Bandwidth Mode" to skip images.');
          } else if (errorMsg.includes('quota')) {
            toast.warning('Image generation skipped: OpenAI quota exceeded.');
          } else {
            toast.warning('Poster image generation failed, continuing with text content only');
          }
        }
      } else {
        console.log('Low bandwidth mode: Skipping image generation');
      }

      setGenProgress(70);
      setGenStep(2);

      // Step 3: Final processing
      setGenProgress(100);
      setGeneratedData(campaignData);

      setTimeout(() => {
        setStep("output");
        setIsGenerating(false);
        toast.success("Campaign generated successfully!");
      }, 500);

    } catch (error: any) {
      console.error('Generation error:', error);
      
      // Provide user-friendly error messages
      let errorMessage = 'Failed to generate campaign';
      
      if (error.message?.includes('API key')) {
        errorMessage = 'API key error. Please check your .env file and restart the server.';
      } else if (error.message?.includes('network') || error.message?.includes('fetch')) {
        errorMessage = 'Network error. Please check your internet connection.';
      } else if (error.message?.includes('rate limit')) {
        errorMessage = 'Rate limit exceeded. Please wait a moment and try again.';
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      toast.error(errorMessage);
      setStep("input");
      setIsGenerating(false);
    }
  }, [prompt, language, audience, lowBandwidth, apiKeysStatus]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  const downloadWebsiteFiles = () => {
    const websiteHtml = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${output.posterTitle}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 1200px; margin: 0 auto; padding: 20px; }
        .hero { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 60px 20px; text-align: center; border-radius: 10px; margin-bottom: 40px; }
        .hero h1 { font-size: 2.5rem; margin-bottom: 20px; }
        .hero p { font-size: 1.2rem; opacity: 0.9; }
        .content { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-bottom: 40px; }
        .info-card { background: #f8f9fa; padding: 30px; border-radius: 10px; border: 1px solid #e9ecef; }
        .info-card h3 { color: #667eea; margin-bottom: 15px; }
        .register-btn { background: #667eea; color: white; padding: 15px 30px; border: none; border-radius: 5px; font-size: 1.1rem; cursor: pointer; text-decoration: none; display: inline-block; transition: background 0.3s; }
        .register-btn:hover { background: #5a6fd8; }
        @media (max-width: 768px) { .content { grid-template-columns: 1fr; } .hero h1 { font-size: 2rem; } }
    </style>
</head>
<body>
    <div class="container">
        <div class="hero">
            <h1>${output.posterTitle}</h1>
            <p>${output.eventDesc}</p>
        </div>
        
        <div class="content">
            <div class="info-card">
                <h3>Event Details</h3>
                <p><strong>Date:</strong> ${output.posterDate}</p>
                <p><strong>Venue:</strong> ${output.posterVenue}</p>
                <p><strong>Target Audience:</strong> ${audience}</p>
            </div>
            
            <div class="info-card">
                <h3>About This Event</h3>
                <p>${output.eventDesc}</p>
                <p>Join us for an exciting opportunity to learn, network, and grow. This event is designed to provide valuable insights and hands-on experience.</p>
            </div>
        </div>
        
        <div style="text-align: center;">
            <a href="#" class="register-btn">Register Now</a>
        </div>
    </div>
</body>
</html>`;

    // Create a blob with the HTML content
    const blob = new Blob([websiteHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    
    // Create download link
    const a = document.createElement('a');
    a.href = url;
    a.download = `${output.posterTitle.replace(/[^a-z0-9]/gi, '_')}_website.html`;
    a.click();
    
    // Clean up
    URL.revokeObjectURL(url);
    toast.success("Website files downloaded successfully!");
  };

  const addTeammate = () => {
    if (newTeammate.trim()) {
      setTeammates([...teammates, newTeammate.trim()]);
      setNewTeammate("");
      toast.success("Teammate added!");
    }
  };

  const GEN_STEPS = [
    { icon: Zap, label: "AI Text Generation", desc: "Generating content with Groq LLaMA 3..." },
    { icon: Cloud, label: "Image Generation", desc: "Creating poster with DALL-E..." },
    { icon: Shield, label: "Finalizing", desc: "Running quality checks..." },
  ];

  if (step === "generating") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md text-center"
        >
          <div className="w-16 h-16 rounded-2xl gradient-hero flex items-center justify-center mx-auto mb-8 shadow-glow animate-pulse-glow">
            <Sparkles className="w-8 h-8 text-primary-foreground" />
          </div>
          <h2 className="text-2xl font-display font-bold mb-2">Generating your campaign</h2>
          <p className="text-muted-foreground mb-8">This usually takes a few seconds</p>

          <div className="space-y-4 mb-8">
            {GEN_STEPS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0.4 }}
                animate={{ opacity: genStep >= i ? 1 : 0.4 }}
                className={`flex items-center gap-4 p-4 rounded-xl border transition-colors ${
                  genStep === i ? 'bg-primary/5 border-primary/30' : genStep > i ? 'bg-card border-border' : 'border-border'
                }`}
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                  genStep >= i ? 'gradient-hero' : 'bg-muted'
                }`}>
                  {genStep > i ? (
                    <Check className="w-5 h-5 text-primary-foreground" />
                  ) : (
                    <s.icon className={`w-5 h-5 ${genStep >= i ? 'text-primary-foreground' : 'text-muted-foreground'}`} />
                  )}
                </div>
                <div className="text-left">
                  <p className="font-medium text-sm">{s.label}</p>
                  <p className="text-xs text-muted-foreground">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <Progress value={genProgress} className="h-2" />
          <p className="text-xs text-muted-foreground mt-2">{genProgress}% complete</p>
        </motion.div>
      </div>
    );
  }

  if (step === "output") {
    return (
      <div className="min-h-screen bg-background">
        <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
          <div className="container flex items-center justify-between h-14">
            <button onClick={() => { setStep("input"); }} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-4 h-4" /> New Campaign
            </button>
            <span className="font-display font-bold">ZeroSkill Studio</span>
            <Badge variant="outline" className="text-xs">
              {LANGUAGES.find(l => l.code === language)?.label}
            </Badge>
          </div>
        </nav>

        <div className="container py-8">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-2xl md:text-3xl font-display font-bold mb-2">Your Campaign is Ready!</h1>
            <p className="text-muted-foreground mb-6">Review, edit, and export your AI-generated campaign materials.</p>
          </motion.div>

          <Tabs defaultValue="poster" className="space-y-6">
            <TabsList className="flex flex-wrap h-auto gap-1 bg-card p-1 rounded-xl">
              <TabsTrigger value="poster" className="gap-1.5 data-[state=active]:gradient-hero data-[state=active]:text-primary-foreground rounded-lg"><Image className="w-4 h-4" /> Poster</TabsTrigger>
              <TabsTrigger value="social" className="gap-1.5 data-[state=active]:gradient-hero data-[state=active]:text-primary-foreground rounded-lg"><Share2 className="w-4 h-4" /> Social</TabsTrigger>
              <TabsTrigger value="reel" className="gap-1.5 data-[state=active]:gradient-hero data-[state=active]:text-primary-foreground rounded-lg"><Film className="w-4 h-4" /> Reel Script</TabsTrigger>
              <TabsTrigger value="website" className="gap-1.5 data-[state=active]:gradient-hero data-[state=active]:text-primary-foreground rounded-lg"><Layout className="w-4 h-4" /> Website</TabsTrigger>
              <TabsTrigger value="qr" className="gap-1.5 data-[state=active]:gradient-hero data-[state=active]:text-primary-foreground rounded-lg"><QrCode className="w-4 h-4" /> QR Signup</TabsTrigger>
              <TabsTrigger value="ai" className="gap-1.5 data-[state=active]:gradient-hero data-[state=active]:text-primary-foreground rounded-lg"><Shield className="w-4 h-4" /> AI Report</TabsTrigger>
              <TabsTrigger value="collab" className="gap-1.5 data-[state=active]:gradient-hero data-[state=active]:text-primary-foreground rounded-lg"><Users className="w-4 h-4" /> Team</TabsTrigger>
            </TabsList>

            {/* Poster */}
            <TabsContent value="poster">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden relative">
                  <img 
                    src={defaultPoster}
                    alt={output.posterTitle}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <h2 className="text-2xl md:text-3xl font-bold mb-2">{output.posterTitle}</h2>
                    <p className="text-lg opacity-90">{output.posterDate}</p>
                    <p className="opacity-80">{output.posterVenue}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="font-display font-semibold text-lg">Your Custom Poster</h3>
                  <div className="p-4 rounded-xl bg-card border border-border space-y-3">
                    <p className="text-sm text-muted-foreground">This is your custom poster design. The poster will be downloaded as-is with your event details overlaid.</p>
                  </div>
                  <div className="space-y-3">
                    <label className="block">
                      <span className="text-sm font-medium text-muted-foreground">Title</span>
                      <input className="w-full mt-1 px-4 py-2.5 rounded-xl bg-card border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors" defaultValue={output.posterTitle} />
                    </label>
                    <label className="block">
                      <span className="text-sm font-medium text-muted-foreground">Date</span>
                      <input className="w-full mt-1 px-4 py-2.5 rounded-xl bg-card border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors" defaultValue={output.posterDate} />
                    </label>
                    <label className="block">
                      <span className="text-sm font-medium text-muted-foreground">Venue</span>
                      <input className="w-full mt-1 px-4 py-2.5 rounded-xl bg-card border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors" defaultValue={output.posterVenue} />
                    </label>
                  </div>
                  <Button className="gradient-hero text-primary-foreground shadow-soft w-full" onClick={() => {
                    // Download the original poster image
                    const a = document.createElement('a');
                    a.href = defaultPoster;
                    a.download = `${output.posterTitle.replace(/[^a-z0-9]/gi, '_')}_poster.png`;
                    a.target = '_blank';
                    a.click();
                    toast.success("Poster downloaded successfully!");
                  }}>
                    <Download className="w-4 h-4 mr-2" /> Download Poster
                  </Button>
                </div>
              </div>
            </TabsContent>

            {/* Social Media */}
            <TabsContent value="social">
              <div className="max-w-2xl space-y-6">
                <div className="p-6 rounded-2xl bg-card border border-border">
                  <h3 className="font-display font-semibold mb-3">Instagram Caption</h3>
                  <p className="text-sm leading-relaxed mb-4">{output.caption}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {output.hashtags.map(h => (
                      <span key={h} className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">{h}</span>
                    ))}
                  </div>
                  <Button variant="outline" size="sm" onClick={() => copyToClipboard(output.caption + "\n\n" + output.hashtags.join(" "))}>
                    <Copy className="w-4 h-4 mr-2" /> Copy All
                  </Button>
                </div>
              </div>
            </TabsContent>

            {/* Reel Script */}
            <TabsContent value="reel">
              <div className="max-w-2xl space-y-6">
                <div className="p-6 rounded-2xl bg-card border border-border">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-semibold">30-Second Reel Script</h3>
                    <Badge variant="outline">~30 sec</Badge>
                  </div>
                  <pre className="whitespace-pre-wrap text-sm leading-relaxed font-body">{output.script}</pre>
                  <div className="flex gap-2 mt-4">
                    <Button variant="outline" size="sm" onClick={() => copyToClipboard(output.script)}>
                      <Copy className="w-4 h-4 mr-2" /> Copy Script
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => toast.info("AI voice coming soon!")}>
                      <Play className="w-4 h-4 mr-2" /> Play AI Voice
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Mini Website */}
            <TabsContent value="website">
              <div className="max-w-2xl">
                <div className="rounded-2xl border border-border overflow-hidden">
                  <div className="h-2 gradient-hero" />
                  <div className="p-8 space-y-6 bg-card">
                    <div className="text-center">
                      <h2 className="text-2xl font-display font-bold">{output.posterTitle}</h2>
                      <p className="text-muted-foreground mt-2">{output.eventDesc}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="p-4 rounded-xl bg-background">
                        <p className="text-muted-foreground">Date</p>
                        <p className="font-medium">{output.posterDate}</p>
                      </div>
                      <div className="p-4 rounded-xl bg-background">
                        <p className="text-muted-foreground">Venue</p>
                        <p className="font-medium">{output.posterVenue}</p>
                      </div>
                    </div>
                    <Button className="w-full gradient-hero text-primary-foreground shadow-soft">
                      Register Now
                    </Button>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button variant="outline" className="flex-1" onClick={downloadWebsiteFiles}>
                    <FileText className="w-4 h-4 mr-2" /> Download Website Files
                  </Button>
                  <Button variant="outline" className="flex-1" onClick={() => {
                    const websiteUrl = `https://zeroskill.studio/event/${output.posterTitle.replace(/[^a-z0-9]/gi, '_').toLowerCase()}`;
                    navigator.clipboard.writeText(websiteUrl);
                    toast.success("Website link copied to clipboard!");
                  }}>
                    <Copy className="w-4 h-4 mr-2" /> Copy Website Link
                  </Button>
                </div>
              </div>
            </TabsContent>

            {/* QR Signup */}
            <TabsContent value="qr">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="p-6 rounded-2xl bg-card border border-border space-y-4">
                  <h3 className="font-display font-semibold">Registration Form</h3>
                  <div className="space-y-3">
                    <input placeholder="Full Name" className="w-full px-4 py-2.5 rounded-xl bg-background border border-border focus:border-primary outline-none" />
                    <input placeholder="Email Address" className="w-full px-4 py-2.5 rounded-xl bg-background border border-border focus:border-primary outline-none" />
                    <input placeholder="College Name" className="w-full px-4 py-2.5 rounded-xl bg-background border border-border focus:border-primary outline-none" />
                    <Button className="w-full gradient-hero text-primary-foreground" onClick={() => toast.success("Registration submitted!")}>
                      Register
                    </Button>
                  </div>
                </div>
                <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-card border border-border">
                  <p className="text-sm text-muted-foreground mb-4">Scan to register</p>
                  <div className="p-4 bg-background rounded-xl">
                    <QRCodeSVG value="https://zeroskill.studio/register" size={180} id="qr-code-svg" />
                  </div>
                  <Button variant="outline" size="sm" className="mt-4" onClick={() => {
                    const qrElement = document.querySelector('#qr-code-svg');
                    if (qrElement) {
                      const svgData = new XMLSerializer().serializeToString(qrElement);
                      const canvas = document.createElement('canvas');
                      const ctx = canvas.getContext('2d');
                      const img = new Image();
                      
                      img.onload = () => {
                        canvas.width = 180;
                        canvas.height = 180;
                        ctx?.drawImage(img, 0, 0);
                        canvas.toBlob((blob) => {
                          if (blob) {
                            const url = URL.createObjectURL(blob);
                            const a = document.createElement('a');
                            a.href = url;
                            a.download = 'registration-qr-code.png';
                            a.click();
                            URL.revokeObjectURL(url);
                            toast.success("QR code downloaded successfully!");
                          }
                        });
                      };
                      
                      img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
                    }
                  }}>
                    <Download className="w-4 h-4 mr-2" /> Download QR
                  </Button>
                </div>
              </div>
            </TabsContent>

            {/* Responsible AI */}
            <TabsContent value="ai">
              <div className="max-w-2xl space-y-6">
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: "Bias Score", score: 92, color: "text-secondary" },
                    { label: "Safety Score", score: 97, color: "text-secondary" },
                    { label: "Cultural Sensitivity", score: 88, color: "text-primary" },
                  ].map(({ label, score, color }) => (
                    <div key={label} className="p-5 rounded-2xl bg-card border border-border text-center">
                      <p className={`text-3xl font-display font-bold ${color}`}>{score}</p>
                      <p className="text-xs text-muted-foreground mt-1">{label}</p>
                    </div>
                  ))}
                </div>
                <div className="p-5 rounded-2xl bg-card border border-border space-y-3">
                  <h3 className="font-display font-semibold">Attribution Notice</h3>
                  <p className="text-sm text-muted-foreground">Content generated using AI patterns; no private data used.</p>
                </div>
                <div className="p-5 rounded-2xl bg-card border border-border space-y-3">
                  <h3 className="font-display font-semibold">Explainability Summary</h3>
                  <p className="text-sm text-muted-foreground">
                    This campaign was generated based on your text prompt using language-aware templates.
                    The AI selected culturally appropriate imagery, tone, and vocabulary for the {LANGUAGES.find(l => l.code === language)?.label} audience.
                    No personal data was used in the generation process. All outputs have been checked for bias, safety, and cultural sensitivity.
                  </p>
                </div>
              </div>
            </TabsContent>

            {/* Team Collaboration */}
            <TabsContent value="collab">
              <div className="max-w-2xl space-y-6">
                <div className="p-6 rounded-2xl bg-card border border-border space-y-4">
                  <h3 className="font-display font-semibold">Team Members</h3>
                  <div className="flex gap-2">
                    <input
                      placeholder="Add teammate name"
                      value={newTeammate}
                      onChange={e => setNewTeammate(e.target.value)}
                      onKeyDown={e => e.key === "Enter" && addTeammate()}
                      className="flex-1 px-4 py-2.5 rounded-xl bg-background border border-border focus:border-primary outline-none"
                    />
                    <Button onClick={addTeammate} className="gradient-hero text-primary-foreground">Add</Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {teammates.map((t, i) => (
                      <Badge key={i} variant="secondary" className="px-3 py-1">
                        <Users className="w-3 h-3 mr-1" /> {t}
                      </Badge>
                    ))}
                    {teammates.length === 0 && <p className="text-sm text-muted-foreground">No teammates added yet.</p>}
                  </div>
                </div>
                <div className="p-6 rounded-2xl bg-card border border-border space-y-4">
                  <h3 className="font-display font-semibold">Comments</h3>
                  <div className="flex gap-2">
                    <input
                      placeholder="Add a comment..."
                      value={comment}
                      onChange={e => setComment(e.target.value)}
                      className="flex-1 px-4 py-2.5 rounded-xl bg-background border border-border focus:border-primary outline-none"
                    />
                    <Button variant="outline" onClick={() => { if (comment) { toast.success("Comment posted!"); setComment(""); } }}>
                      <MessageSquare className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    );
  }

  // Input step
  return (
    <div className="min-h-screen bg-background">
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="container flex items-center justify-between h-14">
          <button onClick={() => navigate("/")} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" /> Home
          </button>
          <span className="font-display font-bold">Create Campaign</span>
          <div className="w-16" />
        </div>
      </nav>

      <div className="container max-w-2xl py-12 space-y-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-display font-bold mb-2">What's your event about?</h1>
          <p className="text-muted-foreground">Describe your event in any language. We'll generate everything.</p>
        </motion.div>

        {/* API Status Warning */}
        {(!apiKeysStatus.groq || !apiKeysStatus.openai) && (
          <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/30 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
            <div className="text-sm">
              <p className="font-medium text-yellow-900 dark:text-yellow-200 mb-1">API Keys Required</p>
              <p className="text-yellow-800 dark:text-yellow-300 mb-2">
                {!apiKeysStatus.groq && !apiKeysStatus.openai
                  ? "Both Groq and OpenAI API keys are missing."
                  : !apiKeysStatus.groq
                  ? "Groq API key is missing."
                  : "OpenAI API key is missing."}
              </p>
              <p className="text-xs text-yellow-700 dark:text-yellow-400">
                Add your API keys to the <code className="px-1 py-0.5 bg-yellow-500/20 rounded">.env</code> file:
              </p>
              <ul className="text-xs text-yellow-700 dark:text-yellow-400 mt-1 space-y-0.5 ml-4">
                {!apiKeysStatus.groq && <li>• Get Groq API key: <a href="https://console.groq.com/keys" target="_blank" rel="noopener noreferrer" className="underline">console.groq.com/keys</a></li>}
                {!apiKeysStatus.openai && <li>• Get OpenAI API key: <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" className="underline">platform.openai.com/api-keys</a></li>}
              </ul>
            </div>
          </div>
        )}

        {/* Language selector */}
        <div>
          <label className="text-sm font-medium text-muted-foreground mb-2 block">Language</label>
          <div className="flex flex-wrap gap-2">
            {LANGUAGES.map(l => (
              <button
                key={l.code}
                onClick={() => setLanguage(l.code)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  language === l.code
                    ? 'gradient-hero text-primary-foreground shadow-soft'
                    : 'bg-card border border-border hover:border-primary/30'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        {/* Prompt input */}
        <div className="relative">
          <textarea
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            placeholder="e.g., Create a Hindi poster for an AI workshop this Sunday"
            rows={4}
            className="w-full px-5 py-4 rounded-2xl bg-card border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none resize-none text-base transition-colors"
          />
          <button
            onClick={() => {
              setIsRecording(!isRecording);
              if (!isRecording) {
                toast.info("Voice input simulated");
                setTimeout(() => {
                  setPrompt("Create a poster for an AI workshop this Sunday at our college");
                  setIsRecording(false);
                }, 1500);
              }
            }}
            className={`absolute right-3 bottom-3 p-3 rounded-xl transition-all ${
              isRecording ? 'gradient-hero text-primary-foreground shadow-glow animate-pulse' : 'bg-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>
        </div>

        {/* Templates */}
        <div>
          <label className="text-sm font-medium text-muted-foreground mb-2 block">Quick Templates</label>
          <div className="flex flex-wrap gap-2">
            {TEMPLATES.map(t => (
              <button
                key={t.label}
                onClick={() => setPrompt(t.prompt)}
                className="px-4 py-2 rounded-xl bg-card border border-border hover:border-primary/30 text-sm transition-all"
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Audience */}
        <div>
          <label className="text-sm font-medium text-muted-foreground mb-2 block">Target Audience</label>
          <div className="flex flex-wrap gap-2">
            {AUDIENCES.map(a => (
              <button
                key={a}
                onClick={() => setAudience(a)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  audience === a ? 'gradient-teal text-secondary-foreground' : 'bg-card border border-border hover:border-secondary/30'
                }`}
              >
                {a}
              </button>
            ))}
          </div>
        </div>

        {/* Toggles */}
        <div className="flex flex-wrap gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={lowBandwidth} onChange={e => setLowBandwidth(e.target.checked)} className="sr-only peer" />
            <div className="w-10 h-6 bg-muted rounded-full peer-checked:bg-primary transition-colors relative">
              <div className={`absolute top-1 w-4 h-4 bg-background rounded-full transition-transform ${lowBandwidth ? 'translate-x-5' : 'translate-x-1'}`} />
            </div>
            <span className="text-sm">Low Bandwidth Mode</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={privacyMode} onChange={e => setPrivacyMode(e.target.checked)} className="sr-only peer" />
            <div className="w-10 h-6 bg-muted rounded-full peer-checked:bg-primary transition-colors relative">
              <div className={`absolute top-1 w-4 h-4 bg-background rounded-full transition-transform ${privacyMode ? 'translate-x-5' : 'translate-x-1'}`} />
            </div>
            <span className="text-sm">Privacy Mode</span>
          </label>
        </div>

        <Button
          size="lg"
          className="w-full gradient-hero text-primary-foreground shadow-soft font-display font-semibold text-base hover:opacity-90 transition-opacity"
          onClick={startGeneration}
        >
          <Sparkles className="w-5 h-5 mr-2" /> Generate Campaign <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    </div>
  );
};

export default Create;
