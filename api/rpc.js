// Vercel function (UNLINKED): read-only fallback for public Solana data when the browser
// can't reach the public node directly. Only read methods are allowed. It never sees a key:
// the vault's 12 words and private keys stay in the visitor's browser and are never sent here.
const UPSTREAM = "https://solana-rpc.publicnode.com";
const ALLOW = new Set(["getSlot", "getBalance", "getSignaturesForAddress", "getTransaction", "getMultipleAccounts"]);

module.exports = async (req, res) => {
  res.setHeader("content-type", "application/json; charset=utf-8");
  res.setHeader("cache-control", "no-store");
  if (req.method !== "POST") { res.status(405).json({ error: "POST only" }); return; }
  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch (e) { res.status(400).json({ error: "bad json" }); return; } }
  const calls = Array.isArray(body) ? body : [body];
  if (!calls.length || calls.length > 20 || calls.some(c => !c || !ALLOW.has(c.method))) {
    res.status(400).json({ error: "method not allowed" }); return;
  }
  try {
    const r = await fetch(UPSTREAM, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    res.status(r.status).send(await r.text());
  } catch (e) {
    res.status(502).json({ error: "upstream unreachable" });
  }
};
