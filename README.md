<!-- @format -->

# Exam Prep Timer

A modern web application for tracking time spent on exam questions during test preparation. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

### 🎯 Core Functionality

- **Question Timer**: Start and stop timing for individual questions
- **Time Tracking**: Precise millisecond-level timing for each question
- **Question History**: Complete log of all completed questions with timing data
- **Statistics Dashboard**: Comprehensive analytics including average time, fastest/slowest questions, and performance breakdown

### 🎤 Voice Mode (Optional)

- **Voice Recognition**: Say "Done" to finish the current question
- **Real-time Listening**: Continuous speech recognition with visual feedback
- **Cross-browser Support**: Works with Chrome, Safari, and other modern browsers

### 📊 Analytics & Insights

- **Performance Categories**: Questions are categorized as Fast (<1 min), Good (1-3 min), or Slow (>3 min)
- **Session Statistics**: Total time, average time per question, questions per hour
- **Best/Worst Tracking**: Identifies your fastest and slowest questions
- **Visual Feedback**: Color-coded performance indicators and progress tracking

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Voice Recognition**: Web Speech API
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd test_question_time_tracker
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Usage

1. **Start a Question**: Click the "Start Question" button to begin timing
2. **Finish a Question**: Click "Finish Question" or say "Done" (if voice mode is enabled)
3. **View Statistics**: Check the statistics panel for insights into your performance
4. **Enable Voice Mode**: Toggle voice recognition to use voice commands

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with the following settings:
   - Framework Preset: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`

### Environment Variables

No environment variables are required for basic functionality. The app works entirely client-side.

## Browser Compatibility

- ✅ **Safari** (recommended for macOS - best voice recognition support)
- ✅ Chrome/Chromium (excellent voice features support)
- ⚠️ **Edge** (voice features may have language support issues on macOS)
- ⚠️ Firefox (voice features may vary)

## Voice Recognition Notes

- **Best Experience**: Safari on macOS provides the most reliable voice recognition
- Requires HTTPS in production (Vercel provides this automatically)
- Works best in quiet environments
- May require microphone permissions
- Edge on macOS may have language support limitations
- Some browsers may have limited support for continuous recognition

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues or questions, please open an issue on GitHub or contact the maintainers.
