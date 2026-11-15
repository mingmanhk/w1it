/**
 * IndexNow API integration for instant URL indexing
 * Supports Bing, Yandex, and other participating search engines
 */

// Previously fell back to a hardcoded key when INDEXNOW_API_KEY was unset,
// so a misconfigured deploy would silently submit under a key nobody chose
// instead of failing loudly. Now it fails closed, matching the pattern
// already used correctly for the Bing keys in src/lib/bing.ts.
const INDEXNOW_API_KEY = process.env.INDEXNOW_API_KEY;
const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
const SITE_HOST = 'w1it.com';

export interface IndexNowSubmission {
  url: string;
  key: string;
  keyLocation: string;
}

export interface IndexNowBatchSubmission {
  host: string;
  key: string;
  keyLocation: string;
  urlList: string[];
}

export interface IndexNowResponse {
  success: boolean;
  statusCode?: number;
  message?: string;
}

function requireApiKey(): string | null {
  if (!INDEXNOW_API_KEY) {
    console.error('IndexNow API key is not configured (INDEXNOW_API_KEY unset).');
    return null;
  }
  return INDEXNOW_API_KEY;
}

/**
 * Submit a single URL to IndexNow
 * @param url - The full URL to submit (e.g., https://w1it.com/blog/new-post)
 * @returns Promise with submission result
 */
export async function submitUrlToIndexNow(url: string): Promise<IndexNowResponse> {
  const apiKey = requireApiKey();
  if (!apiKey) {
    return { success: false, message: 'IndexNow API key is not configured' };
  }

  try {
    const keyLocation = `https://${SITE_HOST}/${apiKey}.txt`;

    const payload: IndexNowSubmission = { url, key: apiKey, keyLocation };

    const response = await fetch(INDEXNOW_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      return {
        success: true,
        statusCode: response.status,
        message: 'URL submitted successfully to IndexNow',
      };
    }

    const body = await response.json().catch(() => null);
    return {
      success: false,
      statusCode: response.status,
      message: body?.message || `IndexNow request failed with status ${response.status}`,
    };
  } catch {
    return {
      success: false,
      message: 'An unexpected error occurred',
    };
  }
}

/**
 * Submit multiple URLs to IndexNow in a single batch
 * @param urls - Array of full URLs to submit
 * @returns Promise with submission result
 */
export async function submitBatchToIndexNow(urls: string[]): Promise<IndexNowResponse> {
  const apiKey = requireApiKey();
  if (!apiKey) {
    return { success: false, message: 'IndexNow API key is not configured' };
  }

  try {
    const keyLocation = `https://${SITE_HOST}/${apiKey}.txt`;

    const payload: IndexNowBatchSubmission = {
      host: SITE_HOST,
      key: apiKey,
      keyLocation,
      urlList: urls,
    };

    const response = await fetch(INDEXNOW_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      return {
        success: true,
        statusCode: response.status,
        message: `${urls.length} URLs submitted successfully to IndexNow`,
      };
    }

    const body = await response.json().catch(() => null);
    return {
      success: false,
      statusCode: response.status,
      message: body?.message || `IndexNow request failed with status ${response.status}`,
    };
  } catch {
    return {
      success: false,
      message: 'An unexpected error occurred',
    };
  }
}

/**
 * Submit sitemap URLs to IndexNow
 * This will notify search engines about all pages in your sitemap
 * @returns Promise with submission result
 */
export async function submitSitemapToIndexNow(): Promise<IndexNowResponse> {
  const sitemapUrl = `https://${SITE_HOST}/sitemap.xml`;

  return submitUrlToIndexNow(sitemapUrl);
}
