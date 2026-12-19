/**
 * SÜPER Aİ — Gemini güvenli proxy (Cloudflare Worker)
 *
 * API anahtarı tarayıcıya hiç gitmez; sadece bu sunucuda gizli değişken olarak durur.
 *
 * Kurulum:
 *  1. https://dash.cloudflare.com → Workers & Pages → Create → Worker
 *  2. Bu dosyanın içeriğini yapıştır, Deploy et
 *  3. Settings → Variables and Secrets:
 *       GEMINI_API_KEY  = (Google AI Studio anahtarın)   [Secret olarak]
 *       ALLOWED_ORIGIN  = https://duygusalbilal-cyber.github.io
 *  4. Worker adresini SÜPER Aİ → Ayarlar → Gemini → "Güvenli proxy" alanına yaz.
 */
const ALLOWED_MODELS = /^gemini-[\w.\-]+$/;

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const allowed = (env.ALLOWED_ORIGIN || 'https://duygusalbilal-cyber.github.io').split(',').map(s => s.trim()).filter(Boolean);
    const ok = allowed.includes('*') || allowed.includes(origin);
    const cors = {
      'Access-Control-Allow-Origin': ok ? (origin || '*') : 'null',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Vary': 'Origin'
    };
    if (request.method === 'OPTIONS') return new Response(null, {status: 204, headers: cors});
    if (!ok) return json({error: {message: 'Bu kaynaktan erişime izin yok'}}, 403, cors);
    if (request.method !== 'POST') return json({error: {message: 'Yalnızca POST'}}, 405, cors);
    if (!env.GEMINI_API_KEY) return json({error: {message: 'Sunucuda GEMINI_API_KEY tanımlı değil'}}, 500, cors);

    let body;
    try { body = await request.json(); } catch { return json({error: {message: 'Geçersiz JSON'}}, 400, cors); }
    if (body.list) { // uygulama erişilebilir modelleri soruyor
      const l = await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=200', {headers: {'x-goog-api-key': env.GEMINI_API_KEY}});
      return new Response(await l.text(), {status: l.status, headers: {...cors, 'Content-Type': 'application/json'}});
    }
    if (!ALLOWED_MODELS.test(body.model || '')) return json({error: {message: 'Geçersiz model adı'}}, 400, cors);
    const model = body.model;
    const payload = {contents: body.contents, generationConfig: body.generationConfig, systemInstruction: body.systemInstruction};
    if (JSON.stringify(payload).length > 200000) return json({error: {message: 'İstek çok büyük'}}, 413, cors);

    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY},
      body: JSON.stringify(payload)
    });
    return new Response(await r.text(), {status: r.status, headers: {...cors, 'Content-Type': 'application/json'}});
  }
};
const json = (o, status, headers) => new Response(JSON.stringify(o), {status, headers: {...headers, 'Content-Type': 'application/json'}});
