import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Sparkles, Mic, Globe, Image, Share2, Film,
  Layout, QrCode, Shield, Users, Zap, ChevronRight,
  Languages, Eye, Type
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import heroImage from "@/assets/hero-illustration.png";

const LANGUAGES = ["English", "हिन्दी", "தமிழ்", "తెలుగు", "বাংলা"] as const;

const FEATURES = [
  { icon: Image, title: "AI Poster Generator", desc: "Beautiful event posters in seconds" },
  { icon: Share2, title: "Social Media Pack", desc: "Captions, hashtags, ready to post" },
  { icon: Film, title: "Reel Script Writer", desc: "30-sec video scripts with hooks" },
  { icon: Layout, title: "Mini Event Website", desc: "Responsive landing page, instant" },
  { icon: QrCode, title: "QR Signup Form", desc: "Collect registrations via QR code" },
  { icon: Shield, title: "Responsible AI", desc: "Bias, safety & sensitivity checks" },
];

const Index = () => {
  const navigate = useNavigate();
  const [selectedLang, setSelectedLang] = useState(0);
  const [highContrast, setHighContrast] = useState(false);
  const [largeText, setLargeText] = useState(false);

  return (
    <div className={`min-h-screen bg-background ${highContrast ? 'contrast-125' : ''} ${largeText ? 'text-lg' : ''}`}>
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-hero flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg">ZeroSkill Studio</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1 bg-card rounded-full p-1">
              {LANGUAGES.map((lang, i) => (
                <button
                  key={lang}
                  onClick={() => setSelectedLang(i)}
                  className={`px-3 py-1 rounded-full text-sm transition-all ${
                    selectedLang === i
                      ? 'gradient-hero text-primary-foreground font-medium'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setHighContrast(!highContrast)}
                className={`p-2 rounded-lg transition-colors ${highContrast ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-card'}`}
                title="High contrast"
              >
                <Eye className="w-4 h-4" />
              </button>
              <button
                onClick={() => setLargeText(!largeText)}
                className={`p-2 rounded-lg transition-colors ${largeText ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-card'}`}
                title="Large text"
              >
                <Type className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="container py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex gap-2 mb-6">
              <Badge variant="outline" className="border-primary/30 text-primary font-medium">
                <Shield className="w-3 h-3 mr-1" /> Privacy-first
              </Badge>
              <Badge variant="outline" className="border-secondary/30 text-secondary font-medium">
                <Languages className="w-3 h-3 mr-1" /> Multilingual
              </Badge>
              <Badge variant="outline" className="border-accent/50 text-accent-foreground font-medium bg-accent/20">
                <Sparkles className="w-3 h-3 mr-1" /> Responsible AI
              </Badge>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-6">
              From idea to poster, reel & website in{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                3 minutes
              </span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
              No design or coding skills needed. Create complete event campaigns in Hindi, Tamil, Telugu, Bengali & English — powered by GenAI.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                size="lg"
                className="gradient-hero text-primary-foreground shadow-soft font-display font-semibold text-base px-8 hover:opacity-90 transition-opacity"
                onClick={() => navigate("/create")}
              >
                Create My Campaign <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="font-display"
              >
                See Examples
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 gradient-hero rounded-3xl opacity-10 blur-3xl" />
            <img
              src={heroImage}
              alt="Students creating AI-powered event campaigns with posters, social media, and QR codes"
              className="relative rounded-2xl shadow-card w-full"
              loading="lazy"
            />
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="container py-16">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Everything you need, <span className="text-primary">one prompt away</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Type or speak your event idea. ZeroSkill Studio generates a full campaign toolkit instantly.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-6 rounded-2xl bg-card border border-border hover:shadow-card transition-all hover:border-primary/20"
            >
              <div className="w-12 h-12 rounded-xl gradient-hero flex items-center justify-center mb-4 group-hover:shadow-glow transition-shadow">
                <feat.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">{feat.title}</h3>
              <p className="text-muted-foreground text-sm">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Templates */}
      <section className="container py-16">
        <h2 className="text-3xl font-display font-bold text-center mb-8">
          Student Campaign Templates
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          {["Hackathon", "Blood Donation", "College Fest", "NGO Drive"].map((t) => (
            <button
              key={t}
              onClick={() => navigate("/create")}
              className="px-5 py-3 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-soft transition-all font-medium"
            >
              {t}
            </button>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="font-display font-semibold text-foreground">ZeroSkill Studio</span>
            <span>— GenAI for Everyone</span>
          </div>
          <p>Built with passion for students</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
