import { generateDiagramAPI } from './api.js';
import { showMissingInputAlert, redirectToApp } from './alerts.js';
import { showLoading, displayResults, showError, showRateLimitError } from './ui.js';

/**
 * Get diagram type from data attribute
 */
function getDiagramType(): string {
  const container = document.querySelector('[data-diagram-type]') as HTMLElement;
  return container?.dataset.diagramType || 'flowchart';
}

/**
 * Main function to generate diagram
 */
async function generateDiagram(): Promise<void> {
  const userInput = document.getElementById('user-input') as HTMLInputElement;

  if (!userInput) return;

  const prompt = userInput.value.trim();
  const selectedType = getDiagramType();

  if (!prompt) {
    await showMissingInputAlert();
    return;
  }

  showLoading();

  try {
    const data = await generateDiagramAPI(prompt, selectedType);
    const textContent = data.text || data.diagram?.text || data.diagram?.code || data.diagram?.mermaidCode || '';
    displayResults(textContent, data.svg);
  } catch (error) {
    console.error('Error generating diagram:', error);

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
  const loginButton = document.getElementById('login-button');
  const unlockFeaturesButton = document.getElementById('unlock-features-button');

  // Generate button click
  generateButton?.addEventListener('click', generateDiagram);

  // Enter key in input
  userInput?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      generateDiagram();
    }
  });

  // Login and unlock buttons
  loginButton?.addEventListener('click', redirectToApp);
  unlockFeaturesButton?.addEventListener('click', redirectToApp);
}

/**
 * Setup example prompts functionality
 */
export function setupExamplePrompts(): void {
  const userInput = document.getElementById('user-input') as HTMLInputElement;

  const examplePrompts = [
    'User calls login api, api validates with database.',
    'Explain binary search algorithm',
    'Create an ERD for a blog system'
  ];

  userInput?.addEventListener('focus', () => {
    if (!userInput.value.trim()) {
      const randomPrompt = examplePrompts[Math.floor(Math.random() * examplePrompts.length)];
      userInput.placeholder = `Try: "${randomPrompt}"`;
    }
  });
}
