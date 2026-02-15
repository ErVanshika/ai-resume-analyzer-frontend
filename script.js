// DOM Elements
const resumeText = document.getElementById('resume-text');
const analyzeBtn = document.getElementById('analyze-btn');
const loadingSpinner = document.getElementById('loading-spinner');
const resultsSection = document.getElementById('results');
const atsScoreValue = document.getElementById('ats-score-value');
const strengthsList = document.getElementById('strengths-list');
const weaknessesList = document.getElementById('weaknesses-list');
const suggestionsList = document.getElementById('suggestions-list');

// Mock AI Response Function (Replace with real API later)
function mockAnalyzeResume(resume) {
    // Simulate API delay
    return new Promise((resolve) => {
        setTimeout(() => {
            // Dummy response based on resume length (for variety)
            const score = resume.length > 500 ? 85 : 65;
            resolve({
                atsScore: score,
                strengths: ['Strong technical skills', 'Clear career progression', 'Relevant experience'],
                weaknesses: ['Lack of quantifiable achievements', 'Generic language'],
                suggestions: ['Add metrics to accomplishments', 'Tailor to job descriptions', 'Use action verbs']
            });
        }, 2000); // 2-second delay for loading effect
    });
}

// Event Listener for Analyze Button
analyzeBtn.addEventListener('click', async () => {
    const text = resumeText.value.trim();
    if (!text) {
        alert('Please paste your resume text first.');
        return;
    }

    // Show loading spinner and hide results
    loadingSpinner.classList.remove('hidden');
    resultsSection.classList.add('hidden');

    try {
        // Call mock AI function (replace with real API)
        const analysis = await mockAnalyzeResume(text);

        // Update results
        atsScoreValue.textContent = `${analysis.atsScore}%`;
        strengthsList.innerHTML = analysis.strengths.map(item => `<li>${item}</li>`).join('');
        weaknessesList.innerHTML = analysis.weaknesses.map(item => `<li>${item}</li>`).join('');
        suggestionsList.innerHTML = analysis.suggestions.map(item => `<li>${item}</li>`).join('');

        // Hide spinner and show results
        loadingSpinner.classList.add('hidden');
        resultsSection.classList.remove('hidden');
    } catch (error) {
        console.error('Error analyzing resume:', error);
        alert('An error occurred. Please try again.');
        loadingSpinner.classList.add('hidden');
    }
});