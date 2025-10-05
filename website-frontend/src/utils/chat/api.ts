/**
 * Generate browser fingerprint for rate limiting
 */
export async function generateBrowserFingerprint(): Promise<string> {
    try {
        const FingerprintJS = await import('@fingerprintjs/fingerprintjs');
        const fp = await FingerprintJS.load();
        const result = await fp.get();
        console.log('Generated browser fingerprint:', result.visitorId);
        return result.visitorId;
    } catch (error) {
        console.warn('FingerprintJS failed, using fallback:', error);
        return 'fallback-' + Math.random().toString(36).substr(2, 9);
    }
}

/**
 * Generate diagram via API call
 */
export async function generateDiagramAPI(prompt: string, selectedType: string): Promise<any> {
    // Generate browser fingerprint for rate limiting
    const browserFingerprint = await generateBrowserFingerprint();

    // Log the request body for debugging
    const requestBody = {
        userPrompt: prompt,
        diagramType: selectedType,
        browserFingerprint: browserFingerprint,
        useMock: true,
    };
    console.log('API Request Body:', JSON.stringify(requestBody, null, 2));

    // Using the API structure from your curl command
    const response = await fetch('https://app.aidiagrammaker.com/api/v1/diagrams/generate', {
        method: 'POST',
        headers: {
            Authorization: 'Bearer adm_wtUUxAO7bhg0fJbrEu4UrR-QaxzMaukdBT9CDhcWVjQ',
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
    });

    const data = await response.json();

    if (!response.ok) {
        // Check if it's a rate limit error even when response is not OK
        if (data.rateLimitError && data.rateLimitError.limit) {
            throw new Error(`RATE_LIMIT:${JSON.stringify(data.rateLimitError)}`);
        }
        throw new Error(data.error || `HTTP error! status: ${response.status}`);
    }

    if (data.success && data.svg) {
        return data;
    } else {
        // Check if it's a rate limit error
        if (data.rateLimitError && data.rateLimitError.limit) {
            throw new Error(`RATE_LIMIT:${JSON.stringify(data.rateLimitError)}`);
        }
        throw new Error(data.error || 'Failed to generate diagram');
    }
}