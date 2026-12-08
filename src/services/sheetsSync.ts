export const APPS_SCRIPT_WEB_APP_URL =
  'https://script.google.com/macros/s/AKfycbwJNlPL6r-d-F1VbQFliCFk1CM7Fe0pAw8xeP_tt5xdl2R5DOSK3rJPmNgCybo4RTGt/exec';

export interface SheetResultPayload {
  studentName: string;
  moduleNumber: number;
  moduleTitle: string;
  correct: number;
  total: number;
  percentage: number;
}

export async function recordResultToGoogleSheets(
  payload: SheetResultPayload
): Promise<{ ok: boolean; verified?: boolean }> {
  const body = JSON.stringify(payload);

  // 1. Primary: CORS-safelisted simple POST (text/plain avoids preflight and lets us verify HTTP 200 + JSON status)
  try {
    const response = await fetch(APPS_SCRIPT_WEB_APP_URL, {
      method: 'POST',
      mode: 'cors',
      credentials: 'omit',
      redirect: 'follow',
      keepalive: true,
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body,
    });

    if (response.ok) {
      try {
        const data = (await response.json()) as { status?: string };
        if (!data.status || data.status === 'success') {
          return { ok: true, verified: true };
        }
      } catch {
        // Non-JSON 200 response still succeeded
        return { ok: true, verified: true };
      }
    }
  } catch {
    // Fall through to no-cors fallback if browser/extension blocks reading redirected CORS response
  }

  // 2. Fallback: no-cors POST so browser CORS restrictions never block submission
  try {
    await fetch(APPS_SCRIPT_WEB_APP_URL, {
      method: 'POST',
      mode: 'no-cors',
      credentials: 'omit',
      redirect: 'follow',
      keepalive: true,
      headers: {
        'Content-Type': 'text/plain',
      },
      body,
    });
    return { ok: true, verified: false };
  } catch {
    return { ok: false, verified: false };
  }
}
