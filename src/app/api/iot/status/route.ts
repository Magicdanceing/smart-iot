export async function GET() {
  const baseUrl =
    process.env.NODE_RED_BASE_URL ?? "http://127.0.0.1:1881";

  try {
    const res = await fetch(`${baseUrl}/api/iot/status`, {
      cache: "no-store",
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