export async function POST(request) {
  try {
    const body = await request.json();
    const timestamp = new Date().toISOString();
    console.log("[Application]", timestamp, JSON.stringify(body, null, 2));
    return Response.json({ ok: true, message: "Thanks! We received your application." });
  } catch (err) {
    console.error("Apply API error:", err);
    return new Response(JSON.stringify({ ok: false, message: "Invalid request" }), { status: 400 });
  }
}

