// scripts/test-adm-client.ts
// Simple runtime check that the v2 generate API is reachable from this project.
import 'dotenv/config';

const BASE_URL = process.env.DIAGRAM_APP_BASE_URL ?? 'https://aidiagrammaker.com';

async function main() {
  const body = {
    inputType: 'text',
    content: 'Create a simple client-server-cache-DB system diagram',
    diagramType: 'system_architecture',
    format: 'svg',
    options: { debug: false, useMock: true },
  };

  const url = `${BASE_URL}/api/v2/diagrams/generate`;
  console.log('Calling', url);

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.DIAGRAM_APP_API_TOKEN!}`,
    },
    body: JSON.stringify(body),
  });

  const text = await res.text();
  console.log('Status:', res.status);
  console.log('Raw response:', text);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});