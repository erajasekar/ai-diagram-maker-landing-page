/**
 * Simple markdown parser for basic formatting
 */
export function parseMarkdown(text: string): string {
    if (!text) return text;

    // Replace markdown formatting with HTML
    return (
        text
            // Headers
            .replace(
                /^### (.*$)/gim,
                '<h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100 mt-4 mb-2">$1</h3>'
            )
            .replace(/^## (.*$)/gim, '<h2 class="text-xl font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-3">$1</h2>')
            .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-6 mb-4">$1</h1>')
            // Bold and italic
            .replace(
                /\*\*\*(.*?)\*\*\*/g,
                '<strong class="font-bold text-gray-900 dark:text-gray-100"><em class="italic">$1</em></strong>'
            )
            .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-gray-900 dark:text-gray-100">$1</strong>')
            .replace(/\*(.*?)\*/g, '<em class="italic text-gray-800 dark:text-gray-200">$1</em>')
            // Code blocks
            .replace(
                /```([\s\S]*?)```/g,
                '<pre class="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 overflow-x-auto my-4"><code class="text-sm text-gray-800 dark:text-gray-200">$1</code></pre>'
            )
            // Inline code
            .replace(
                /`([^`]+)`/g,
                '<code class="bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 px-2 py-1 rounded text-sm">$1</code>'
            )
            // Lists
            .replace(/^\* (.*$)/gim, '<li class="ml-4 list-disc text-gray-800 dark:text-gray-200">$1</li>')
            .replace(/^- (.*$)/gim, '<li class="ml-4 list-disc text-gray-800 dark:text-gray-200">$1</li>')
            // Line breaks
            .replace(/\n\n/g, '</p><p class="mb-3 text-gray-800 dark:text-gray-200">')
            .replace(/\n/g, '<br>')
    );
}