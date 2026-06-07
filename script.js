// Simple Sentiment Analyzer Logic (Lexicon-based)
const lexicon = {
    // Positive words
    'love': 3, 'wonderful': 4, 'amazing': 4, 'great': 3, 'good': 2, 'happy': 3, 'excellent': 4, 'excited': 3,
    'awesome': 4, 'fantastic': 4, 'joy': 3, 'nice': 2, 'perfect': 4, 'beautiful': 3, 'best': 3, 'cool': 2,
    'enjoy': 2, 'glad': 2, 'thanks': 2, 'win': 3, 'wow': 4, 'yes': 1, 'yum': 3, 'sweet': 2,
    // Negative words
    'hate': -3, 'awful': -4, 'terrible': -4, 'bad': -2, 'sad': -3, 'worst': -4, 'poor': -2, 'horrible': -4,
    'angry': -3, 'dislike': -2, 'boring': -2, 'wrong': -2, 'stupid': -3, 'ugly': -3, 'useless': -3, 'evil': -4,
    'pain': -3, 'sick': -2, 'scary': -2, 'fear': -3, 'no': -1, 'fail': -2, 'loss': -2, 'crap': -3
};

function analyzeSentiment(text) {
    const tokens = text.toLowerCase().replace(/[^\w\s]/g, '').split(/\s+/);
    let score = 0;
    
    tokens.forEach(token => {
        if (lexicon[token]) {
            score += lexicon[token];
        }
    });
    
    return { score };
}

const textInput = document.getElementById('textInput');
const resultDisplay = document.getElementById('result');
const body = document.body;

const config = {
    positive: {
        label: '😊 Positive',
        class: 'res-pos',
        color: '#10b981'
    },
    negative: {
        label: '😔 Negative',
        class: 'res-neg',
        color: '#f43f5e'
    },
    neutral: {
        label: '😐 Neutral',
        class: 'res-neu',
        color: '#64748b'
    },
    initial: {
        label: 'Waiting for text...',
        class: 'res-neu',
        color: '#64748b'
    }
};

function updateUI(sentimentType) {
    const data = config[sentimentType];
    
    resultDisplay.textContent = data.label;
    resultDisplay.className = `sentiment-result ${data.class}`;
    
    // Update Background Glow
    body.style.setProperty('--accent-color', data.color);
}

textInput.addEventListener('input', (e) => {
    const text = e.target.value.trim();
    
    if (!text) {
        updateUI('initial');
        return;
    }

    const { score } = analyzeSentiment(text);

    let type = 'neutral';
    if (score > 0) type = 'positive';
    else if (score < 0) type = 'negative';

    updateUI(type);
});

// Set initial state
updateUI('initial');
