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
): Promise<{ ok: boolean }> {
  try {
    await fetch(APPS_SCRIPT_WEB_APP_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain',
      },
      body: JSON.stringify(payload),
    });
    return { ok: true };
  } catch {
    return { ok: false };
  }
}
