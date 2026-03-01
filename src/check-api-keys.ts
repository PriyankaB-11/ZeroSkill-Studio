import { areApiKeysConfigured } from './lib/api';

console.log('🔍 Checking API Configuration...\n');

const status = areApiKeysConfigured();

console.log('Groq API Key:', status.groq ? '✅ Configured' : '❌ Missing');
console.log('OpenAI API Key:', status.openai ? '✅ Configured' : '❌ Missing');

if (!status.groq || !status.openai) {
  console.log('\n⚠️  API keys are missing!');
  console.log('\nPlease add them to your .env file:');
  if (!status.groq) {
    console.log('  VITE_GROQ_API_KEY=your_groq_key_here');
  }
  if (!status.openai) {
    console.log('  VITE_OPENAI_API_KEY=your_openai_key_here');
  }
  console.log('\nSee QUICKSTART.md for detailed instructions.');
  process.exit(1);
} else {
  console.log('\n✅ All API keys are configured!');
  console.log('You can now run: npm run dev');
  process.exit(0);
}
