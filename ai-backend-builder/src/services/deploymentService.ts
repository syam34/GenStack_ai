// src/services/deploymentService.ts
import axios, { AxiosResponse } from 'axios';
import logger from '../utils/logger';

export const deployToVercel = async (code: string, token: string): Promise<string> => {
  try {
    const response: AxiosResponse<{ url: string }> = await axios.post(
      'https://api.vercel.com/v13/deployments',
      {
        files: [{ file: 'index.js', data: code }]
      },
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );
    return response.data.url; // Now typed as string
  } catch (err) {
    logger.error('Deployment error', err);
    throw err;
  }
};