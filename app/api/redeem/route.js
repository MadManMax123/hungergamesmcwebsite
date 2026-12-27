// DUMMY BACKEND. Replace with a database lookup later.
export async function POST(request) {
  const { code } = await request.json().catch(() => ({}));
  if (typeof code !== 'string' || !code.trim() || code.length > 40) {
    return Response.json({ error: 'Enter a valid code.' }, { status: 400 });
  }
  return Response.json({ key: 'DEMO0000DEMO0000DEMO0000DEMO0000', demo: true });
}

// The mod will later call GET ?code=KEY&player=NAME and expects text starting with "OK".
// Until the database exists, every request is refused.
export async function GET() {
  return new Response('NOT_IMPLEMENTED', { status: 501 });
}
