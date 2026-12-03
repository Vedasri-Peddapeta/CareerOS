import { defineConfig, loadEnv, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { GoogleGenAI } from '@google/genai';

function localAiMiddlewarePlugin(): Plugin {
  return {
    name: 'careeros-local-ai-middleware',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '');
      server.middlewares.use('/api/ai', async (req, res, next) => {
        if (req.method !== 'POST') {
          next();
          return;
        }

        let rawBody = '';
        req.on('data', (chunk) => {
          rawBody += chunk;
        });

        req.on('end', async () => {
          res.setHeader('Content-Type', 'application/json');
          const apiKey = env.GEMINI_API_KEY || process.env.GEMINI_API_KEY;

          if (!apiKey) {
            res.statusCode = 200;
            res.end(
              JSON.stringify({
                configured: false,
                message: 'GEMINI_API_KEY not set. Using demonstration AI mode.',
              })
            );
            return;
          }

          try {
            const parsedBody = JSON.parse(rawBody || '{}') as {
              action?: string;
              context?: unknown;
              prompt?: string;
            };

            const ai = new GoogleGenAI({ apiKey });
            const model = env.GEMINI_MODEL || process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';

            const response = await ai.models.generateContent({
              model,
              contents: JSON.stringify({
                action: parsedBody.action,
                instruction: parsedBody.prompt || '',
                studentContext: parsedBody.context,
              }),
              config: {
                systemInstruction:
                  'You are CareerOS AI. Return valid JSON matching the requested action schema. Ground advice strictly in the studentContext provided.',
                responseMimeType: 'application/json',
                temperature: 0.4,
              },
            });

            const jsonOut = JSON.parse(response.text || '{}');
            res.statusCode = 200;
            res.end(JSON.stringify({ configured: true, data: jsonOut }));
          } catch (error) {
            res.statusCode = 502;
            res.end(
              JSON.stringify({
                configured: true,
                error: error instanceof Error ? error.message : 'Local Gemini request failed',
              })
            );
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localAiMiddlewarePlugin()],
});
