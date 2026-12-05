module.exports = function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Content-Type", "application/json");
  const base = `https://${req.headers.host}`;
  return res.status(200).json({
    name: "Vidrama.asia API",
    author: "Vamz Spectre / VamxAPI",
    description:
      "Backend REST API multi-provider short drama Vidrama.asia: daftar provider, home agregat, pencarian lintas provider, detail drama (Dramabox dengan daftar chapter), dan stream per episode.",
    version: "1.0.0",
    status: "ok",
    base_url: base,
    example_output: {
      success: { status: 200, success: true, data: {} },
      error: { status: 400, success: false, error: "Pesan error deskriptif" },
    },
    status_codes: {
      200: "OK - Berhasil",
      400: "Parameter tidak valid / wajib diisi",
      404: "Endpoint / resource tidak ditemukan",
      500: "Internal server error",
      502: "Error dari server sumber atau timeout upstream",
    },
    providers: [
      "all", "dramabox", "stardusttv", "freereels", "dramawavev2",
      "meloshort", "sodareels", "vibeshort", "storyreel",
    ],
    endpoints: [
      {
        method: "GET",
        path: "/api/providers",
        query: [],
        response: ["total", "providers[].key", "providers[].label", "providers[].href", "providers[].image", "providers[].isVipOnly"],
        description: "Daftar seluruh provider drama yang tersedia di Vidrama.asia",
        example: `${base}/api/providers`,
      },
      {
        method: "GET",
        path: "/api/home",
        query: ["provider"],
        response: ["provider", "total", "results[].id", "results[].provider", "results[].title", "results[].cover", "results[].episodes", "results[].tags", "results[].synopsis", "results[].url"],
        description: "Home drama per provider atau agregat semua provider (default: all)",
        example: `${base}/api/home?provider=dramabox`,
      },
      {
        method: "GET",
        path: "/api/search",
        query: ["q"],
        response: ["query", "total", "results[].id", "results[].provider", "results[].title", "results[].cover", "results[].episodes", "results[].tags", "results[].synopsis", "results[].url"],
        description: "Pencarian lintas provider (StardustTV + Dramabox + filter home all)",
        example: `${base}/api/search?q=dewa`,
      },
      {
        method: "GET",
        path: "/api/detail",
        query: ["provider", "id"],
        response: ["detail.id", "detail.provider", "detail.title", "detail.cover", "detail.episodes", "detail.tags", "detail.synopsis", "detail.url", "totalChapters", "chapters[].episode", "chapters[].chapterId", "chapters[].name", "chapters[].isFree", "raw"],
        description: "Detail drama. Untuk provider=dramabox, juga mengembalikan totalChapters & chapters",
        example: `${base}/api/detail?provider=dramabox&id=42000023894`,
      },
      {
        method: "GET",
        path: "/api/stream",
        query: ["provider", "id", "episode"],
        response: ["provider", "id", "episode", "videoUrl", "fallbackUrl", "qualities"],
        description: "Ambil link video stream per episode",
        example: `${base}/api/stream?provider=dramabox&id=42000023894&episode=1`,
      },
    ],
  });
};
