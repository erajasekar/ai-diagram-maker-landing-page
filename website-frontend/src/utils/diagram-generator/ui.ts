import { parseMarkdown } from './markdown.js';
import { generateSignUpPromptHTML } from './signup-prompt.js';

/**
 * Show loading state in the UI
 */
export function showLoading(): void {
  const loadingState = document.getElementById('loading-state');
  const outputSection = document.getElementById('output-section');
  const premiumFeatures = document.getElementById('premium-features');
  const generateButton = document.getElementById('generate-button') as HTMLButtonElement;

  loadingState?.classList.remove('hidden');
  outputSection?.classList.add('hidden');
  premiumFeatures?.classList.add('hidden');

  // Disable button and show loading state
  if (generateButton) {
    generateButton.disabled = true;
    generateButton.classList.add('opacity-50', 'cursor-not-allowed');
    const originalText = generateButton.innerHTML;
    generateButton.setAttribute('data-original-text', originalText);
    generateButton.innerHTML = `
      <svg class="animate-spin h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      <span>Generating...</span>
    `;
  }

  // Scroll to loading indicator
  setTimeout(() => {
    loadingState?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 100);
}

/**
 * Hide loading state in the UI
 */
function hideLoading(): void {
  const loadingState = document.getElementById('loading-state');
  const generateButton = document.getElementById('generate-button') as HTMLButtonElement;

  loadingState?.classList.add('hidden');

  // Re-enable button and restore original text
  if (generateButton) {
    generateButton.disabled = false;
    generateButton.classList.remove('opacity-50', 'cursor-not-allowed');
    const originalText = generateButton.getAttribute('data-original-text');
    if (originalText) {
      generateButton.innerHTML = originalText;
    }
  }
}

/**
 * Display diagram results in the UI
 */
export function displayResults(textContent: string, imageContent: string): void {
  const outputSection = document.getElementById('output-section');
  const premiumFeatures = document.getElementById('premium-features');
  const unlockPremiumSection = document.getElementById('unlock-premium-section');
  const imageSection = document.getElementById('image-section');
  const textSection = document.getElementById('text-section');
  const imageOutput = document.getElementById('image-output');
  const textOutput = document.getElementById('text-output');

  hideLoading();
  outputSection?.classList.remove('hidden');
  premiumFeatures?.classList.remove('hidden');
  unlockPremiumSection?.classList.add('hidden');

  const hasImageContent = imageContent?.trim() && !imageContent.includes('No visual content available');
  const hasTextContent = textContent?.trim() && textContent.trim() !== 'Generated content';

  // Show/hide sections based on content
  if (hasImageContent) {
    // If there's SVG, show only the image section, hide text section
    imageSection?.classList.remove('hidden');
    textSection?.classList.add('hidden');
  } else if (hasTextContent) {
    // If there's no SVG but there's text, show AI response in diagram canvas
    imageSection?.classList.remove('hidden');
    textSection?.classList.add('hidden');
  } else {
    // No content at all: show image section with placeholder
    imageSection?.classList.remove('hidden');
    textSection?.classList.add('hidden');
  }

  // Display SVG output or AI response in diagram canvas
  if (imageOutput) {
    if (hasImageContent) {
      // Show SVG
      imageOutput.innerHTML = imageContent;
    } else if (hasTextContent) {
      // Show AI response in diagram canvas when there's no SVG
      const parsedContent = parseMarkdown(textContent);
      imageOutput.innerHTML = `
        <div class="prose prose-sm max-w-none text-gray-800 dark:text-gray-200 leading-relaxed p-4">
          <div class="flex items-center space-x-2 mb-4">
            <div class="flex items-center justify-center w-6 h-6 bg-brand-600 rounded">
              <svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/>
              </svg>
            </div>
            <h4 class="text-base font-semibold text-gray-900 dark:text-white">AI Response</h4>
          </div>
          <p class="text-gray-800 dark:text-gray-200">${parsedContent}</p>
        </div>
      `;
    }
  }
}

/**
 * Show error message in the UI
 */
export function showError(message: string): void {
  const outputSection = document.getElementById('output-section');
  const unlockPremiumSection = document.getElementById('unlock-premium-section');
  const imageSection = document.getElementById('image-section');
  const textSection = document.getElementById('text-section');
  const imageOutput = document.getElementById('image-output');

  hideLoading();
  outputSection?.classList.remove('hidden');
  unlockPremiumSection?.classList.remove('hidden');
  imageSection?.classList.remove('hidden');
  textSection?.classList.add('hidden');

  const errorContent = `
    <div class="flex flex-col items-center justify-center h-full text-center py-16">
      <div class="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mb-6">
        <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
        </svg>
      </div>
      <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Oops! Something went wrong</h3>
      <p class="text-gray-600 dark:text-gray-400 mb-4">We encountered an issue processing your request. Please try again with a simpler description.</p>
    </div>
  `;

  if (imageOutput) {
    imageOutput.innerHTML = errorContent;
  }
}

/**
 * Show rate limit error in the UI
 */
export function showRateLimitError(rateLimitInfo: any): void {
  const outputSection = document.getElementById('output-section');
  const unlockPremiumSection = document.getElementById('unlock-premium-section');
  const imageSection = document.getElementById('image-section');
  const textSection = document.getElementById('text-section');
  const imageOutput = document.getElementById('image-output');

  hideLoading();
  outputSection?.classList.remove('hidden');
  unlockPremiumSection?.classList.remove('hidden');
  imageSection?.classList.remove('hidden');
  textSection?.classList.add('hidden');

  const resetTime = new Date(rateLimitInfo.resetAt);
  const now = new Date();
  const hoursUntilReset = Math.ceil((resetTime.getTime() - now.getTime()) / (1000 * 60 * 60));

  const rateLimitContent = `
    <div class="flex flex-col items-center justify-center h-full text-center py-16 px-4">
      <div class="w-16 h-16 bg-gradient-to-r from-brand-600 to-brand-500 rounded-full flex items-center justify-center mb-6">
        <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
        </svg>
      </div>
      <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">You have used daily limit for free diagrams!</h3>
      <p class="text-sm text-gray-500 dark:text-gray-400 mb-6">Reset in ${hoursUntilReset} hours</p>
      ${generateSignUpPromptHTML({})}
    </div>
  `;

  if (imageOutput) {
    imageOutput.innerHTML = rateLimitContent;
  }
}
