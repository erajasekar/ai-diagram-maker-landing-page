import { defineConfig } from 'orval';

export default defineConfig({
  admApi: {
    input: {
      // Use the raw OpenAPI spec from the MCP repo
      target:
        'https://raw.githubusercontent.com/erajasekar/ai-diagram-maker-mcp/main/apispec/adm-openapi.json',
    },
    output: {
      mode: 'single',
      target: './src/generated/adm-api.ts',
      schemas: './src/generated/model',
      client: 'fetch',
      httpClient: 'fetch',
    },
  },
  admApiZod: {
    input: {
      target:
        'https://raw.githubusercontent.com/erajasekar/ai-diagram-maker-mcp/main/apispec/adm-openapi.json',
    },
    output: {
      mode: 'single',
      target: './src/generated/adm-api.zod.ts',
      client: 'zod',
    },
  },
});

