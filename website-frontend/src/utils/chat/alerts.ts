/**
 * Show SweetAlert2 notification for missing description
 */
export async function showSweetAlert(): Promise<void> {
    try {
        const Swal = (await import('sweetalert2')).default;
        const result = await Swal.fire({
            title: 'Missing Description',
            text: 'Please enter a description for your diagram to get started!',
            icon: 'info',
            confirmButtonText: 'Got it!',
            confirmButtonColor: '#3B82F6',
            background: document.documentElement.classList.contains('dark') ? '#1F2937' : '#FFFFFF',
            color: document.documentElement.classList.contains('dark') ? '#F9FAFB' : '#111827',
            customClass: {
                popup: 'rounded-2xl shadow-2xl border-0',
                title: 'text-lg font-semibold',
                htmlContainer: 'text-sm',
                confirmButton: 'rounded-lg px-6 py-2.5 font-medium transition-all duration-200',
            },
            showClass: {
                popup: 'animate__animated animate__fadeInDown animate__faster',
            },
            hideClass: {
                popup: 'animate__animated animate__fadeOutUp animate__faster',
            },
        });

        // Focus back on the input after closing the alert
        if (result.isConfirmed) {
            const userInput = document.getElementById('user-input') as HTMLInputElement;
            if (userInput) {
                userInput.focus();
            }
        }
    } catch (error) {
        console.warn('SweetAlert2 failed, using fallback alert:', error);
        alert('Please enter a description for your diagram');
    }
}

/**
 * Handle premium feature notifications
 */
export function handlePremiumFeature(featureName: string): void {
    // Create a more elegant modal-style notification
    const notification = document.createElement('div');
    notification.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    notification.innerHTML = `
    <div class="bg-white dark:bg-gray-800 rounded-2xl p-8 mx-4 max-w-md shadow-2xl">
      <div class="text-center">
        <div class="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg class="w-8 h-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
          </svg>
        </div>
        <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Premium Feature</h3>
        <p class="text-gray-600 dark:text-gray-300 mb-6">${featureName} is available with a free account. Sign up to unlock this functionality!</p>
        <div class="flex space-x-3">
          <button onclick="this.closest('.fixed').remove()" class="flex-1 px-4 py-2 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors">
            Cancel
          </button>
          <button onclick="document.getElementById('login-button').click(); this.closest('.fixed').remove()" class="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
            Sign Up Free
          </button>
        </div>
      </div>
    </div>
  `;
    document.body.appendChild(notification);

    // Remove after 5 seconds if not manually closed
    setTimeout(() => {
        if (document.body.contains(notification)) {
            notification.remove();
        }
    }, 5000);
}

/**
 * Redirect to the main app
 */
export function redirectToApp(): void {
    // Navigate to the main app (which should be the API you mentioned)
    window.open('https://app.aidiagrammaker.com/diagram/new', '_blank');
}