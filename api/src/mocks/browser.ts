/**
 * MSW Browser Setup
 * Enable API mocking in browser for development
 */

import { setupWorker } from 'msw';
import { handlers } from './handlers';

export const worker = setupWorker(...handlers);
