export async function GET() {
  const baseUrl = process.env.NODE_RED_BASE_URL;
  const apiKey = process.env.NODE_RED_API_KEY;

  if (!baseUrl) {
    return Response.json(
      {
        ok: false,
        error: "NODE_RED_BASE_URL is not configured",
      },
      { status: 500 }
    );
  }

  if (!apiKey) {
    return Response.json(
      {
        ok: false,
        error: "NODE_RED_API_KEY is not configured",
      },
      { status: 500 }
    );
  }

  try {
    const res = await fetch(`${baseUrl}/api/iot/status`, {
      cache: "no-store",
      headers: {
        "x-api-key": apiKey,
      },
    });

    if (!res.ok) {
      return Response.json(
        {
          ok: false,
          error: "Node-RED API request failed",
          status: res.status,
        },
        { status: 502 }
      );
    }

    const data = await res.json();

    return Response.json({
      ok: true,
      data,
    });
  } catch {
    return Response.json(
      {
        ok: false,
        error: "Cannot connect to Node-RED API",
      },
      { status: 500 }
    );
  }
}