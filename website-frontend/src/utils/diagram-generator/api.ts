/**
 * Generate browser fingerprint for rate limiting
 */
async function generateBrowserFingerprint(): Promise<string> {
  try {
    const FingerprintJS = await import('@fingerprintjs/fingerprintjs');
    const fp = await FingerprintJS.load();
    const result = await fp.get();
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
  const browserFingerprint = await generateBrowserFingerprint();

  const requestBody = {
    userPrompt: prompt,
    diagramType: selectedType,
    browserFingerprint:'browserFingerprint13',
    useMock: true,
  };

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
    if (data.rateLimitError?.limit) {
      throw new Error(`RATE_LIMIT:${JSON.stringify(data.rateLimitError)}`);
    }
    throw new Error(data.error || `HTTP error! status: ${response.status}`);
  }

  // Return data if success is true, even without SVG (text-only responses are valid)
  if (data.success) {
    return data;
  }

  if (data.rateLimitError?.limit) {
    throw new Error(`RATE_LIMIT:${JSON.stringify(data.rateLimitError)}`);
  }

  throw new Error(data.error || 'Failed to generate diagram');
}
