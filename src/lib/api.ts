import Groq from 'groq-sdk';
import OpenAI from 'openai';

// Initialize Groq client for text generation
const groqApiKey = import.meta.env.VITE_GROQ_API_KEY;
if (!groqApiKey) {
  console.warn('⚠️ GROQ API key is missing. Please add VITE_GROQ_API_KEY to your .env file');
}

const groq = groqApiKey ? new Groq({
  apiKey: groqApiKey,
  dangerouslyAllowBrowser: true // Required for client-side usage
}) : null;

// Initialize OpenAI client for DALL-E image generation
const openaiApiKey = import.meta.env.VITE_OPENAI_API_KEY;
if (!openaiApiKey) {
  console.warn('⚠️ OpenAI API key is missing. Please add VITE_OPENAI_API_KEY to your .env file');
}

const openai = openaiApiKey ? new OpenAI({
  apiKey: openaiApiKey,
  dangerouslyAllowBrowser: true // Required for client-side usage
}) : null;

export interface CampaignData {
  posterTitle: string;
  posterDate: string;
  posterVenue: string;
  caption: string;
  hashtags: string[];
  script: string;
  eventDesc: string;
  posterImageUrl?: string;
}

/**
 * Generate campaign content using Groq's LLaMA 3 model
 */
export async function generateCampaignContent(
  prompt: string,
  language: string,
  audience: string
): Promise<CampaignData> {
  if (!groq) {
    throw new Error('Groq API key is not configured. Please add VITE_GROQ_API_KEY to your .env file');
  }

  const languageNames: Record<string, string> = {
    en: 'English',
    hi: 'Hindi',
    ta: 'Tamil',
    te: 'Telugu',
    bn: 'Bengali'
  };

  const systemPrompt = `You are an expert event marketing assistant. Generate campaign content in ${languageNames[language] || 'English'} for ${audience}.

Your response must be a valid JSON object with these exact fields:
{
  "posterTitle": "catchy event title",
  "posterDate": "event date and time",
  "posterVenue": "event location",
  "caption": "engaging social media caption (2-3 sentences)",
  "hashtags": ["#hashtag1", "#hashtag2", "#hashtag3", "#hashtag4", "#hashtag5"],
  "script": "30-second video script with HOOK, BODY, and CTA sections",
  "eventDesc": "brief event description (1-2 sentences)"
}

Make it culturally appropriate, engaging, and tailored for ${audience}.`;

  const userPrompt = `Create a complete event campaign for: ${prompt}

Target audience: ${audience}
Language: ${languageNames[language] || 'English'}

Generate all content in the specified language. Make it exciting and compelling!`;

  // Try multiple models in order of preference
  const models = [
    'llama-3.3-70b-versatile',  // Latest LLaMA 3.3 70B
    'llama-3.1-70b-versatile',  // LLaMA 3.1 70B
    'llama-3.1-8b-instant',     // Faster 8B model fallback
    'mixtral-8x7b-32768'        // Alternative model
  ];

  let lastError: Error | null = null;

  for (const model of models) {
    try {
      console.log(`Trying Groq model: ${model}`);
      
      const completion = await groq.chat.completions.create({
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        model: model,
        temperature: 0.7,
        max_tokens: 2000,
        response_format: { type: 'json_object' }
      });

      const responseText = completion.choices[0]?.message?.content;
      if (!responseText) {
        throw new Error('No response from Groq API');
      }

      const data = JSON.parse(responseText);
      
      // Validate required fields
      if (!data.posterTitle || !data.caption || !data.hashtags || !data.script) {
        throw new Error('Invalid response format from API');
      }

      console.log(`✅ Successfully generated content with model: ${model}`);
      return data as CampaignData;
      
    } catch (error: any) {
      console.warn(`Model ${model} failed:`, error.message);
      lastError = error;
      
      // If it's not a model error, don't try other models
      if (!error.message?.includes('decommissioned') && 
          !error.message?.includes('not found') &&
          !error.message?.includes('model')) {
        break;
      }
      
      // Continue to next model
      continue;
    }
  }

  // If all models failed, throw the last error
  console.error('All Groq models failed. Last error:', lastError);
  throw new Error(`Failed to generate campaign content: ${lastError?.message || 'All models failed'}`);
}

/**
 * Generate poster image using DALL-E
 */
export async function generatePosterImage(
  eventTitle: string,
  eventDescription: string,
  audience: string
): Promise<string> {
  if (!openai) {
    throw new Error('OpenAI API key is not configured. Please add VITE_OPENAI_API_KEY to your .env file');
  }

  const imagePrompt = `Create a professional, modern event poster for "${eventTitle}". 
${eventDescription}

Style: Clean, vibrant, professional design suitable for ${audience}. 
Include abstract geometric shapes, gradient colors (purple, blue, teal), and modern typography aesthetic.
No text overlay needed - just the visual design.
High quality, eye-catching, suitable for social media and printing.`;

  try {
    console.log('Generating poster image with DALL-E...');
    
    const response = await openai.images.generate({
      model: 'dall-e-3',
      prompt: imagePrompt,
      n: 1,
      size: '1024x1792', // Vertical poster format
      quality: 'standard',
      style: 'vivid'
    });

    const imageUrl = response.data[0]?.url;
    if (!imageUrl) {
      throw new Error('No image URL returned from DALL-E');
    }

    console.log('✅ Successfully generated poster image');
    return imageUrl;
    
  } catch (error: any) {
    console.error('Error generating poster image:', error);
    
    // Provide more helpful error messages
    if (error.message?.includes('billing')) {
      throw new Error('OpenAI billing not set up. Please add payment method at platform.openai.com/account/billing');
    }
    
    if (error.message?.includes('quota')) {
      throw new Error('OpenAI quota exceeded. Please check your usage at platform.openai.com/usage');
    }
    
    if (error.message?.includes('content_policy')) {
      throw new Error('Image prompt violated content policy. Please try a different event description.');
    }
    
    throw new Error(`Failed to generate poster image: ${error.message || 'Unknown error'}`);
  }
}

/**
 * Check if API keys are configured
 */
export function areApiKeysConfigured() {
  return {
    groq: !!groqApiKey,
    openai: !!openaiApiKey
  };
}
