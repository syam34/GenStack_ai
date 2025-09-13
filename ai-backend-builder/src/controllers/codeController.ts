import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { generateBackendCode } from '../services/aiService';
import logger from '../utils/logger';

const prisma = new PrismaClient();

export const generateCode = async (req: Request, res: Response) => {
  const { prompt, designId } = req.body;
  try {
    const code = await generateBackendCode(prompt);
    await prisma.design.update({
      where: { id: designId },
      data: { backendCode: code }
    });
    res.json({ code });
  } catch (err) {
    logger.error('Code generation error', err);
    res.status(500).json({ error: 'Code generation failed' });
  }
};