/**
 * Generates HTML for the sign-up prompt component
 * This ensures consistent styling across the application
 */
export function generateSignUpPromptHTML(options: {
  title?: string;
  subtitle?: string;
  buttonId?: string;
}): string {
  const {
    title = 'Get 10 free AI credits per month',
    subtitle = '',
    buttonId = 'login-button',
  } = options;

  return `
    <div class="bg-gradient-to-br from-navy-50 to-brand-50 dark:from-gray-800/50 dark:to-brand-900/10 rounded-2xl p-8 text-center border-2 border-brand-200 dark:border-brand-800/30 max-w-md w-full mx-auto">
      <h4 class="text-2xl font-bold text-navy-900 dark:text-white mb-2">${title}</h4>
      ${subtitle ? `<p class="text-navy-600 dark:text-gray-300 mb-6">${subtitle}</p>` : ''}
      <button onclick="document.getElementById('${buttonId}').click()" class="w-full max-w-xs mx-auto px-8 py-4 bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600 text-white text-lg font-semibold rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
        Sign Up Free
      </button>
      <p class="text-xs text-gray-500 dark:text-gray-400 mt-3">No credit card required</p>
    </div>
  `;
}
