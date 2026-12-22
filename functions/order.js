// Cloudflare Pages Function: receives an order and posts it to Discord
const products = {
  texture: ["Custom texture pack", 199],
  schem: ["Schematic build", 249],
  discord: ["Discord server setup", 299],
  smp: ["SMP config", 349],
  web: ["Basic website", 459],
};

export async function onRequestPost({ request, env }) {
  let data;
  try {
    data = await request.json();
  } catch {
    return new Response("Bad request", { status: 400 });
  }
  const item = Object.hasOwn(products, data?.product) ? products[data.product] : null;
  const discord = String(data?.discord ?? "").trim().slice(0, 40);
  const txn = String(data?.txn ?? "").trim().slice(0, 40);
  if (!item || !discord || !txn) return new Response("Bad request", { status: 400 });

  const res = await fetch(env.DISCORD_WEBHOOK, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      content: `New order (check payment in eSewa)\nItem: ${item[0]} - Rs. ${item[1]}\nDiscord: ${discord}\nTransaction: ${txn}`,
      allowed_mentions: { parse: [] },
    }),
  });
  return new Response(res.ok ? "ok" : "Webhook failed", { status: res.ok ? 200 : 502 });
}
