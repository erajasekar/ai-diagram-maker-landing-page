/**
 * Show SweetAlert2 notification for missing description
 */
export async function showMissingInputAlert(): Promise<void> {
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

    if (result.isConfirmed) {
      const userInput = document.getElementById('user-input') as HTMLInputElement;
      userInput?.focus();
    }
  } catch (error) {
    console.warn('SweetAlert2 failed, using fallback alert:', error);
    alert('Please enter a description for your diagram');
  }
}

/**
 * The app is retired: send users to the project story instead.
 */
export function redirectToApp(): void {
  window.location.href = '/about-this-project';
}
