import { parseMarkdown } from './markdown.js';

/**
 * Show loading state in the UI
 */
export function showLoading(): void {
    const loadingState = document.getElementById('loading-state');
    const outputSection = document.getElementById('output-section');
    const premiumFeatures = document.getElementById('premium-features');

    if (loadingState) {
        loadingState.classList.remove('hidden');
    }
    if (outputSection) {
        outputSection.classList.add('hidden');
    }
    if (premiumFeatures) {
        premiumFeatures.classList.add('hidden');
    }
    // Keep unlock premium section visible during loading
}

/**
 * Hide loading state in the UI
 */
export function hideLoading(): void {
    const loadingState = document.getElementById('loading-state');
    if (loadingState) {
        loadingState.classList.add('hidden');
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
    if (outputSection) {
        outputSection.classList.remove('hidden');
    }
    if (premiumFeatures) {
        premiumFeatures.classList.remove('hidden');
    }

    // After diagram generation, hide the unlock premium section and show the edit/save/download features
    if (unlockPremiumSection) {
        unlockPremiumSection.classList.add('hidden');
    }

    // Check what content we have and show/hide sections accordingly
    const hasImageContent =
        imageContent && imageContent.trim() !== '' && !imageContent.includes('No visual content available');
    const hasTextContent = textContent && textContent.trim() !== '' && textContent.trim() !== 'Generated content';

    if (hasImageContent && hasTextContent) {
        // Show both sections
        if (imageSection) {
            imageSection.classList.remove('hidden');
        }
        if (textSection) {
            textSection.classList.remove('hidden');
        }
    } else if (hasImageContent && !hasTextContent) {
        // Show only image section
        if (imageSection) {
            imageSection.classList.remove('hidden');
        }
        if (textSection) {
            textSection.classList.add('hidden');
        }
    } else if (!hasImageContent && hasTextContent) {
        // Show only text section
        if (imageSection) {
            imageSection.classList.add('hidden');
        }
        if (textSection) {
            textSection.classList.remove('hidden');
        }
    } else {
        // Fallback: show both sections with default content
        if (imageSection) {
            imageSection.classList.remove('hidden');
        }
        if (textSection) {
            textSection.classList.remove('hidden');
        }
    }

    // Display SVG output directly without extra wrapper (if image section is shown)
    if (hasImageContent && imageOutput) {
        imageOutput.innerHTML = imageContent;
    }

    // Display text output directly without extra wrapper (if text section is shown)
    if (hasTextContent && textOutput) {
        const parsedContent = parseMarkdown(textContent);
        textOutput.innerHTML = `
      <div class="prose prose-sm max-w-none text-gray-800 dark:text-gray-200 leading-relaxed">
        ${parsedContent}
      </div>
    `;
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
    if (outputSection) {
        outputSection.classList.remove('hidden');
    }

    // Keep unlock premium section visible on error
    if (unlockPremiumSection) {
        unlockPremiumSection.classList.remove('hidden');
    }

    // Show only the image section with error message, hide text section
    if (imageSection) {
        imageSection.classList.remove('hidden');
    }
    if (textSection) {
        textSection.classList.add('hidden');
    }

    // Show user-friendly error message in image area only
    const errorContent = `
    <div class="flex flex-col items-center justify-center h-full text-center py-16">
      <div class="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mb-6">
        <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
        </svg>
      </div>
      <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Let's try a different approach!</h3>
      <p class="text-gray-600 dark:text-gray-400 mb-4">Try rephrasing your request with simpler language or fewer elements</p>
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
    if (outputSection) {
        outputSection.classList.remove('hidden');
    }

    // Keep unlock premium section visible on error
    if (unlockPremiumSection) {
        unlockPremiumSection.classList.remove('hidden');
    }

    // Show only the image section with rate limit message, hide text section
    if (imageSection) {
        imageSection.classList.remove('hidden');
    }
    if (textSection) {
        textSection.classList.add('hidden');
    }

    // Calculate hours until reset
    const resetTime = new Date(rateLimitInfo.resetAt);
    const now = new Date();
    const hoursUntilReset = Math.ceil((resetTime.getTime() - now.getTime()) / (1000 * 60 * 60));

    // Show user-friendly rate limit message
    const rateLimitContent = `
    <div class="flex flex-col items-center justify-center h-full text-center py-16">
      <div class="w-16 h-16 bg-blue-500 dark:bg-blue-600 rounded-full flex items-center justify-center mb-6">
        <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
      </div>
      <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Daily limit reached!</h3>
      <p class="text-gray-600 dark:text-gray-400 mb-4">You've used all ${rateLimitInfo.limit} limits</p>
      <p class="text-sm text-gray-500 dark:text-gray-500 mb-6">Reset in ${hoursUntilReset} hours</p>
      <div class="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 max-w-md">
        <p class="text-blue-800 dark:text-blue-200 text-sm font-medium mb-2">Want unlimited requests?</p>
        <button onclick="document.getElementById('login-button').click()" class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm">
          Sign Up Free
        </button>
      </div>
    </div>
  `;

    if (imageOutput) {
        imageOutput.innerHTML = rateLimitContent;
    }
}