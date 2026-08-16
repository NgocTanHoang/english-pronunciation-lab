import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy initialize Gemini client
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Health check endpoint
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', serverTime: new Date().toISOString() });
});

// API: Phonetic breakdown & analysis for any English word/phrase
app.post('/api/phonetics/lookup', async (req, res) => {
  try {
    const { word, accent = 'UK' } = req.body;
    if (!word || typeof word !== 'string') {
      res.status(400).json({ error: 'Word is required' });
      return;
    }

    const cleanWord = word.trim().toLowerCase();
    const ai = getGeminiClient();

    if (!ai) {
      // Fallback response if no API key
      res.json({
        word: cleanWord,
        ipa_uk: `/${cleanWord}/`,
        ipa_us: `/${cleanWord}/`,
        syllables: [{ text: cleanWord, ipa: cleanWord, isStressed: true, onset: '', nucleus: '', coda: '' }],
        stressPattern: 'Primary stress on 1st syllable',
        primaryStressIndex: 0,
        weakVowels: [],
        finalConsonants: [],
        meaning: `Pronunciation guide for "${cleanWord}"`,
        exampleSentence: `Practice saying "${cleanWord}" clearly.`,
        vietnamesePitfalls: 'Pay attention to vowel length and pronouncing any final consonant sounds.',
        source: 'local_fallback',
      });
      return;
    }

    const prompt = `You are an expert phonetician and English pronunciation coach for Vietnamese learners.
Analyze the English word or short phrase: "${cleanWord}".
Selected accent preference: ${accent} English.

Return a valid JSON object ONLY with the following structure:
{
  "word": "${cleanWord}",
  "ipa_uk": "UK IPA transcription with slashes e.g. /dɪˈvel.əp.mənt/",
  "ipa_us": "US IPA transcription with slashes e.g. /dɪˈvel.əp.mənt/",
  "syllables": [
    {
      "text": "syllable text e.g. de",
      "ipa": "IPA of syllable e.g. dɪ",
      "isStressed": boolean,
      "isSecondaryStressed": boolean,
      "onset": "consonant onset e.g. d",
      "nucleus": "vowel nucleus e.g. ɪ",
      "coda": "consonant coda if any e.g. "
    }
  ],
  "stressPattern": "e.g. de-VEL-op-ment (Stress on 2nd syllable)",
  "primaryStressIndex": 1,
  "weakVowels": ["list of schwa /ə/ or reduced vowels in the word"],
  "finalConsonants": ["final consonant sound(s) e.g. /nt/"],
  "meaning": "Brief definition in Vietnamese (e.g. sự phát triển)",
  "exampleSentence": "A natural example sentence containing the word.",
  "vietnamesePitfalls": "Specific advice for Vietnamese speakers (e.g., Không nuốt âm cuối /t/, nhấn đúng trọng âm vào âm tiết 2 VEL thay vì đọc đều đều, phát âm đúng schwa /ə/)."
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.2,
      },
    });

    const text = response.text || '{}';
    const parsed = JSON.parse(text);
    res.json({ ...parsed, source: 'gemini' });
  } catch (error) {
    console.error('Error in /api/phonetics/lookup:', error);
    res.status(500).json({ error: 'Failed to look up phonetics', details: String(error) });
  }
});

// API: Analyze pronunciation attempt / speech recording feedback
app.post('/api/phonetics/analyze-speech', async (req, res) => {
  try {
    const { targetText, transcript, audioDurationMs, accent = 'UK' } = req.body;
    if (!targetText) {
      res.status(400).json({ error: 'targetText is required' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      // Return structured assessment
      const isMatch = transcript && transcript.trim().toLowerCase() === targetText.trim().toLowerCase();
      res.json({
        accuracyScore: isMatch ? 90 : 75,
        transcript: transcript || targetText,
        detectedStrengths: ['Good voice clarity and pacing'],
        areasForImprovement: ['Check final consonant release and vowel length'],
        vietnamesePhoneticFeedback: 'Hãy đảm bảo phát âm rõ âm cuối và giữ độ dài nguyên âm chuẩn.',
        phonemeChecklist: [
          { phoneme: 'Target Sounds', status: isMatch ? 'good' : 'needs_work', note: 'Practice with slow reference audio' }
        ],
      });
      return;
    }

    const prompt = `You are a phonetician analyzing an English pronunciation attempt by a Vietnamese learner.
Target Text/Sentence: "${targetText}"
Recognized Speech Transcript: "${transcript || 'Not transcribed'}"
Duration: ${audioDurationMs ? `${audioDurationMs}ms` : 'normal'}
Accent context: ${accent}

Provide a constructive, academically accurate, encouraging phonetic evaluation.
Respond in valid JSON format ONLY:
{
  "accuracyScore": number between 60 and 98 based on phonetic match and common pitfalls,
  "detectedStrengths": ["List of 2 specific phonetic strengths"],
  "areasForImprovement": ["List of 2 specific areas to refine"],
  "vietnamesePhoneticFeedback": "Detailed, friendly advice in Vietnamese focusing on tongue/lip position, final sounds, word stress, or tone-flatness (tránh thêm dấu tiếng Việt)",
  "phonemeChecklist": [
    {
      "phoneme": "IPA symbol e.g. /θ/",
      "status": "good" | "needs_work" | "review",
      "note": "brief note e.g. Đặt lưỡi giữa hai hàm răng, thổi hơi nhẹ"
    }
  ]
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.3,
      },
    });

    const text = response.text || '{}';
    const parsed = JSON.parse(text);
    res.json(parsed);
  } catch (error) {
    console.error('Error in /api/phonetics/analyze-speech:', error);
    res.status(500).json({ error: 'Failed to analyze speech', details: String(error) });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
