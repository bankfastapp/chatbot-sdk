// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { assistantRequest } from './request-schema';
import { handleFileUpload } from './upload/route';

describe('assistant request validation', () => {
  const body = { threadId: null, message: 'hello', files: [] };

  it('accepts omitted metadata and produces the same result on replay', () => {
    expect(assistantRequest.parse(body)).toEqual(body);
    expect(assistantRequest.parse({ ...body })).toEqual(body);
  });

  it('preserves string metadata, the prompt and an existing thread', () => {
    const request = {
      ...body,
      threadId: 'existing',
      clientSidePrompt: 'answer briefly',
      data: { count: '0', label: 'first' },
    };
    expect(assistantRequest.parse(request)).toEqual(request);
  });

  it('rejects non-string metadata and malformed file lists', () => {
    for (const data of [{ count: 1 }, { nested: {} }, null, []]) {
      expect(assistantRequest.safeParse({ ...body, data }).success).toBe(false);
    }
    expect(assistantRequest.safeParse({ ...body, files: [1] }).success).toBe(
      false,
    );
  });

  it('returns a validation error for an unsupported upload', async () => {
    const form = new FormData();
    form.append(
      'file',
      new Blob(['hello'], { type: 'text/unsupported' }),
      'example.txt',
    );
    const response = await handleFileUpload(
      new Request('https://example.invalid/upload', {
        method: 'POST',
        body: form,
      }),
    );
    expect(response.status).toBe(400);
    expect(await response.text()).toContain('Unsupported file type');
  });
});
