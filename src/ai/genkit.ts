import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

export const ai = genkit({
  plugins: [googleAI({apiKey: 'AIzaSyDXtKXKjNanSZNyBMjH7LgeKyFuk4W8EJw'})],
});
