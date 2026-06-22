/**
 * MSW Node Setup
 * Enable API mocking in Node.js for testing
 */

import { setupServer } from 'msw/node';
import { handlers } from './handlers';

export const server = setupServer(...handlers);
