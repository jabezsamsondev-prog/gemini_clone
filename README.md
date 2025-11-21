# Gemini Clone

A clean and interactive web-based chat interface that integrates with Google's Gemini AI API. This project provides a simple yet elegant UI for conversing with the Gemini 2.0 Flash model.

## Features

- **Real-time AI Chat**: Interact with Google's Gemini 2.0 Flash AI model
- **Markdown Support**: Responses are rendered with proper markdown formatting
- **Code Highlighting**: Syntax highlighting for code blocks in AI responses
- **Responsive Design**: Clean and modern interface that works across devices
- **Keyboard Shortcuts**: Press Enter to send messages quickly
- **Loading States**: Visual feedback while waiting for AI responses

## Technologies Used

- **HTML5** - Structure
- **CSS3** - Styling
- **JavaScript (ES6+)** - Functionality
- **Google Gemini API** - AI responses
- **Marked.js** - Markdown parsing
- **Highlight.js** - Code syntax highlighting
- **Boxicons** - Icons

## Setup

1. Clone the repository:
```bash
git clone https://github.com/jabezsamsondev-prog/gemini_clone.git
cd gemini_clone
```

2. Get your Gemini API key:
   - Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new API key
   - Copy the API key

3. Update the API key in `script.js`:
```javascript
const GEMINI_API_KEY = "YOUR_API_KEY_HERE";
```

4. Open `index.html` in your browser or use a local server:
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve
```

5. Navigate to `http://localhost:8000` (or your server's address)

## Usage

1. Type your question or prompt in the input field
2. Click the send button or press Enter
3. Wait for the AI to generate a response
4. The conversation history is displayed in the chat area

## Project Structure

```
gemini_clone/
├── index.html          # Main HTML file
├── script.js           # JavaScript logic and API integration
├── style.css           # Styling
├── images/             # Image assets
│   └── gemini-ai.svg
└── README.md           # Project documentation
```

## Security Note

⚠️ **Important**: Never commit your actual API key to version control. Consider using environment variables or a backend service to protect your API key in production.

## License

This project is open source and available for educational purposes.

## Acknowledgments

- Google Gemini API for powering the AI responses
- Boxicons for the icon library
- Highlight.js for code syntax highlighting
- Marked.js for markdown rendering

---

Made with ❤️ by [jabezsamsondev-prog](https://github.com/jabezsamsondev-prog)
