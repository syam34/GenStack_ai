import logger from '../utils/logger';
// Mock AI - Replace with real API
export const generateBackendCode = async (prompt: string): Promise<string> => {
  // Mock response for now
  if (prompt.includes('API')) {
    return `
      app.get('/api/users', async (req, res) => {
        const users = await prisma.user.findMany();
        res.json(users);
      });
    `;
  }
  if (prompt.includes('model')) {
    return `
      model Product {
        id    Int     @id @default(autoincrement())
        name  String
      }
    `;
  }
  logger.warn('AI prompt not recognized');
  return '// Generated code placeholder';
};

// For real AI (uncomment and add API key in .env):
/*
import OpenAI from 'openai';
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export const generateBackendCode = async (prompt: string): Promise<string> => {
  const completion = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [{ role: 'user', content: \`Generate backend code for: \${prompt}\` }]
  });
  return completion.choices[0].message.content || '';
};
*/