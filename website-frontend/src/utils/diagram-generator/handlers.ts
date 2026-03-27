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
 * Get input type: fixed on Mermaid/ASCII pages, otherwise always "text" for v2 API
 */
function getInputType(): 'text' | 'mermaid' | 'ascii' {
  const container = document.querySelector('[data-diagram-type]') as HTMLElement;
  const fixed = container?.dataset.defaultInputType;
  if (fixed === 'mermaid' || fixed === 'ascii') return fixed;
  return 'text';
}

/**
 * Main function to generate diagram
 */
async function generateDiagram(): Promise<void> {
  const userInput = document.getElementById('user-input') as HTMLInputElement;

  if (!userInput) return;

  const content = userInput.value.trim();
  const selectedType = getDiagramType();
  const inputType = getInputType();

  if (!content) {
    await showMissingInputAlert();
    return;
  }

  showLoading();

  try {
    const data = await generateDiagramAPI(content, selectedType, inputType);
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
 * Setup all event listeners.
 * Generate button uses delegation so it still works after showLoading/hideLoading replace its innerHTML.
 */
export function setupEventListeners(): void {
  const container = document.querySelector('[data-diagram-type]');
  const userInput = document.getElementById('user-input') as HTMLInputElement;
  const loginButton = document.getElementById('login-button');
  const unlockFeaturesButton = document.getElementById('unlock-features-button');

  // Astro view transitions can re-run scripts; make this idempotent per-page container
  if (container instanceof HTMLElement) {
    if (container.dataset.dgListenersInitialized === 'true') return;
    container.dataset.dgListenersInitialized = 'true';
  }

  // Generate button: delegate so clicks work after loading state restores button content
  container?.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    if (target.id === 'generate-button' || target.closest('#generate-button')) {
      e.preventDefault();
      generateDiagram();
    }
  });

  // Enter key in input
  if (userInput) {
    // Avoid double-binding if setupEventListeners is called again in the same DOM
    if (userInput.dataset.dgKeyListenerInitialized !== 'true') {
      userInput.dataset.dgKeyListenerInitialized = 'true';
      userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          generateDiagram();
        }
      });
    }
  }

  // Login and unlock buttons
  loginButton?.addEventListener('click', redirectToApp);
  unlockFeaturesButton?.addEventListener('click', redirectToApp);
}

