// Sifarişi yoxlayır və Telegram-a göndərir.
// Vercel -> Settings -> Environment Variables: TELEGRAM_BOT_TOKEN, CHAT_ID
const products = require('../products.js');

const PHONE = /^\+(994[1-9]\d{8}|90\d{10}|7\d{10}|44\d{10})$/;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_ORDERS = 5;
const recent = new Map(); // sadə spam limiti (hər server nüsxəsi üçün ayrıca)

function tooMany(ip) {
    const now = Date.now();
    if (recent.size > 1000) recent.clear();
    const times = (recent.get(ip) || []).filter(t => now - t < WINDOW_MS);
    times.push(now);
    recent.set(ip, times);
    return times.length > MAX_ORDERS;
}

const escapeHtml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Qiymət brauzerdən yox, products.js-dən götürülür
function readOrder(body) {
    if (!body || typeof body !== 'object') return null;
    const name = typeof body.name === 'string' ? body.name.replace(/\s+/g, ' ').trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone : '';
    if (name.length < 2 || name.length > 50 || !PHONE.test(phone)) return null;
    if (!Array.isArray(body.items) || !body.items.length || body.items.length > products.length) return null;

    const seen = new Set();
    const items = [];
    for (const item of body.items) {
        const product = item && products.find(p => p.id === item.id);
        if (!product || seen.has(product.id)) return null;
        if (!Number.isInteger(item.qty) || item.qty < 1 || item.qty > 99) return null;
        seen.add(product.id);
        items.push({ name: product.name, qty: item.qty, sum: product.price * item.qty });
    }
    return { name, phone, items, total: items.reduce((s, i) => s + i.sum, 0) };
}

module.exports = async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return res.status(405).json({ error: 'method' });
    }
    const origin = req.headers.origin;
    if (origin && origin !== `https://${req.headers.host}`) return res.status(403).json({ error: 'origin' });

    let body;
    try { body = req.body; } catch (e) { body = null; } // səhv JSON
    const order = readOrder(body);
    if (!order) return res.status(400).json({ error: 'invalid' });

    const { TELEGRAM_BOT_TOKEN, CHAT_ID } = process.env;
    if (!TELEGRAM_BOT_TOKEN || !CHAT_ID) {
        console.error('TELEGRAM_BOT_TOKEN / CHAT_ID yazılmayıb');
        return res.status(503).json({ error: 'not_configured' });
    }

    const ip = String(req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    if (tooMany(ip)) return res.status(429).json({ error: 'too_many' });

    const text = '🛒 <b>YENİ SİFARİŞ GƏLDİ!</b>\n\n'
        + `👤 <b>Müştəri:</b> ${escapeHtml(order.name)}\n`
        + `📞 <b>Telefon:</b> ${order.phone}\n\n`
        + `📦 <b>Məhsullar:</b>\n${order.items.map(i => `• ${escapeHtml(i.name)} (x${i.qty}) — <b>${i.sum.toFixed(2)} ₼</b>`).join('\n')}\n\n`
        + `💰 <b>Cəmi məbləğ:</b> ${order.total.toFixed(2)} ₼`;

    try {
        const tg = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ chat_id: CHAT_ID, text, parse_mode: 'HTML' }),
            signal: AbortSignal.timeout(8000)
        });
        if (!tg.ok) {
            console.error('Telegram cavabı:', tg.status);
            return res.status(502).json({ error: 'telegram' });
        }
    } catch (e) {
        console.error('Telegram-a qoşulmaq olmadı:', e.name); // URL-də token var, tam xəta yazılmır
        return res.status(502).json({ error: 'telegram' });
    }
    return res.status(200).json({ status: 'success' });
};
