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

/** V2 API input types for diagram generation */
export type DiagramInputType = 'text' | 'mermaid' | 'ascii';

/** Options for v2 diagrams/generate API */
interface DiagramGenerateOptions {
  saveDiagramEnabled: boolean;
  workspaceId?: string;
  useMock: boolean;
  isIconEnabled: boolean;
  debug: boolean;
  colorTheme: string;
  colorMode: 'light' | 'dark';
}

/**
 * Generate diagram via API call (v2 payload with inputType)
 */
export async function generateDiagramAPI(
  content: string,
  selectedType: string,
  inputType: DiagramInputType = 'text',
  prompt = ''
): Promise<any> {
  const browserFingerprint = await generateBrowserFingerprint();

  const useMock =
    typeof import.meta.env.VITE_USE_MOCK === 'string'
      ? import.meta.env.VITE_USE_MOCK === 'true'
      : true;

  const options: DiagramGenerateOptions = {
    saveDiagramEnabled: false,
    useMock,
    isIconEnabled: false,
    debug: false,
    colorTheme: 'pastel-layers',
    colorMode: 'light',
  };

  const requestBody = {
    inputType,
    content,
    prompt: prompt || undefined,
    diagramType: selectedType,
    format: 'svg',
    options: {
      ...options,
      workspaceId: browserFingerprint,
    },
  };

  const response = await fetch('/api/generate-diagram', {
    method: 'POST',
    headers: {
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
