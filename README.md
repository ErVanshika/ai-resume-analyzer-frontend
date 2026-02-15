Copy code
# AI Resume Analyzer

A modern, responsive frontend-only web application that analyzes resumes using AI-powered insights. Paste your resume text and get an ATS score, strengths, weaknesses, and improvement suggestions.

## Features
- Clean, card-based UI with animations
- Responsive design (works on all devices)
- Mock AI analysis (easily replaceable with a real API)
- No backend required

## How to Run
1. Clone or download the repository.
2. Open `index.html` in any modern web browser.
3. Paste your resume text and click "Analyze Resume".

## Replacing Mock AI with Real API
To integrate a real AI API (e.g., OpenAI's GPT or a custom service):
1. Sign up for an API provider and get an API key.
2. In `script.js`, replace the `mockAnalyzeResume` function with a real fetch call.
   Example:
   ```javascript
   async function analyzeResume(resume) {
       const response = await fetch('https://api.example.com/analyze', {
           method: 'POST',
           headers: {
               'Content-Type': 'application/json',
               'Authorization': 'Bearer YOUR_API_KEY'
           },
           body: JSON.stringify({ text: resume })
       });
       return response.json();
   }