import { generateDiagramAPI } from './api.js';
import { showSweetAlert, handlePremiumFeature, redirectToApp } from './alerts.js';
import { showLoading, displayResults, showError, showRateLimitError } from './ui.js';

let currentDiagramData: any = null;

/**
 * Main function to generate diagram
 */
export async function generateDiagram(): Promise<void> {
    const userInput = document.getElementById('user-input') as HTMLInputElement;
    const diagramType = document.getElementById('diagram-type') as HTMLSelectElement;

    if (!userInput || !diagramType) return;

    const prompt = userInput.value.trim();
    const selectedType = diagramType.value;

    if (!prompt) {
        await showSweetAlert();
        return;
    }

    showLoading();

    try {
        const data = await generateDiagramAPI(prompt, selectedType);
        currentDiagramData = data;
        displayResults(
            data.text || data.diagram?.text || data.diagram?.code || data.diagram?.mermaidCode || 'Generated content',
            data.svg
        );
    } catch (error) {
        console.error('Error generating diagram:', error);

        // Check if it's a rate limit error
        if (error instanceof Error && error.message.startsWith('RATE_LIMIT:')) {
            const rateLimitData = JSON.parse(error.message.replace('RATE_LIMIT:', ''));
            showRateLimitError(rateLimitData);
        } else {
            showError('Sorry, there was an error generating your diagram. Please try again.');
        }
    }
}

/**
 * Setup all event listeners
 */
export function setupEventListeners(): void {
    const generateButton = document.getElementById('generate-button');
    const userInput = document.getElementById('user-input') as HTMLInputElement;
    const diagramType = document.getElementById('diagram-type') as HTMLSelectElement;
    const editButton = document.getElementById('edit-button');
    const saveButton = document.getElementById('save-button');
    const downloadButton = document.getElementById('download-button');
    const loginButton = document.getElementById('login-button');
    const unlockFeaturesButton = document.getElementById('unlock-features-button');

    // Generate button click
    if (generateButton) {
        generateButton.addEventListener('click', generateDiagram);
    }

    // Enter key in input
    if (userInput) {
        userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                generateDiagram();
            }
        });
    }

    // Update diagram type in button text
    if (diagramType) {
        diagramType.addEventListener('change', (e) => {
            const target = e.target as HTMLSelectElement;
            if (target && generateButton) {
                const selectedText = target.options[target.selectedIndex].text;
                generateButton.innerHTML = `
          <span>Generate ${selectedText}</span>
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
        `;
            }
        });
    }

    // Premium feature handlers (show login prompt)
    if (editButton) {
        editButton.addEventListener('click', () => handlePremiumFeature('Editing'));
    }
    if (saveButton) {
        saveButton.addEventListener('click', () => handlePremiumFeature('Saving'));
    }
    if (downloadButton) {
        downloadButton.addEventListener('click', () => handlePremiumFeature('Downloading'));
    }

    // Login button - redirect to main app
    if (loginButton) {
        loginButton.addEventListener('click', redirectToApp);
    }

    // Unlock features button - same as login
    if (unlockFeaturesButton) {
        unlockFeaturesButton.addEventListener('click', redirectToApp);
    }
}

/**
 * Setup example prompts functionality
 */
export function setupExamplePrompts(): void {
    const userInput = document.getElementById('user-input') as HTMLInputElement;

    // Add some example prompts functionality
    const examplePrompts = [
        'Create a simple login flow',
        'Show the process of baking cookies',
        'Explain how internet works',
        'Draw a user registration process',
    ];

    // Add click-to-fill functionality for common prompts
    if (userInput) {
        userInput.addEventListener('focus', () => {
            if (!userInput.value.trim()) {
                const randomPrompt = examplePrompts[Math.floor(Math.random() * examplePrompts.length)];
                userInput.placeholder = `Try: "${randomPrompt}"`;
            }
        });
    }
}