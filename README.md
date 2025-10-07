# Perplexity Clone

A Next.js powered AI search application that mimics the functionality of Perplexity.ai. This application uses Google's Gemini AI models to provide intelligent responses to user queries.

## Features

- AI-powered search responses using Google Gemini models
- Chat interface with conversation history
- Image generation capabilities
- Responsive design with dark/light mode support
- Local storage for conversation history

## Tech Stack

- **Framework**: Next.js 15
- **AI Models**: Google Gemini 2.0 Flash & 2.5 Pro
- **Styling**: Tailwind CSS with shadcn/ui components
- **State Management**: React Hooks
- **Storage**: LocalStorage for conversation history
- **AI Integration**: Genkit AI framework

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/girishlade111/Perplexity-Clone.git
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env.local` file with your Google AI API key:
   ```env
   GOOGLE_API_KEY=your_google_api_key_here
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:9002](http://localhost:9002) in your browser.

## Available Scripts

- `npm run dev` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm run start` - Runs the built app in production mode
- `npm run lint` - Runs ESLint
- `npm run typecheck` - Runs TypeScript type checking

## How It Works

The application uses Google's Gemini AI models to generate responses to user queries. When a user submits a query:

1. Text-based queries are processed by the Gemini 2.5 Pro model
2. Image requests are detected and processed by the Gemini 2.0 Flash model with image generation capabilities
3. Responses are formatted and displayed in a chat interface
4. Conversations are saved to localStorage for persistence

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a pull request

## Learn More

To learn more about the technologies used in this project:

- [Next.js Documentation](https://nextjs.org/docs)
- [Genkit AI Framework](https://github.com/firebase/genkit)
- [Google Gemini API](https://ai.google.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)