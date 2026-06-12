// ================== PhishGuard AI.js - GROQ (Super Fast) ==================
const GROQ_API_KEY = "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";

async function cekLink() {
    const urlInput = document.getElementById("urlInput").value.trim();
    const resultBox = document.getElementById("resultBox");

    if (!urlInput) {
        resultBox.innerHTML = `<span style="color:#ef4444;">⚠️ Masukkan URL terlebih dahulu!</span>`;
        return;
    }

    resultBox.innerHTML = `
        <span style="color:#22c55e;">⚡ Menganalisis dengan Groq AI (super cepat)...</span>
    `;

    try {
        const prompt = `
Kamu adalah ahli keamanan siber profesional bernama PhishGuard.
Analisis URL berikut dan berikan penjelasan yang jelas, detail, dan meyakinkan dalam bahasa Indonesia.

URL: ${urlInput}

Struktur respons:
- Mulai dengan kesimpulan langsung (contoh: "Tautan ini berbahaya...", "Tautan ini mencurigakan...", atau "Tautan ini tampak aman...").
- Berikan 2-4 alasan spesifik dengan nomor.
- Akhiri dengan bagian "Saran Keamanan:" berupa bullet points.
Gunakan nada profesional dan tegas.
`;

        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${GROQ_API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "llama-3.3-70b-versatile",
                messages: [{ role: "user", content: prompt }],
                temperature: 0.6,
                max_tokens: 800
            })
        });

        if (response.status === 429) {
            resultBox.innerHTML = `<span style="color:#f59e0b;">⏳ Rate limit tercapai. Tunggu 15-30 detik lalu coba lagi.</span>`;
            return;
        }

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        let resultText = data.choices[0].message.content;

        resultBox.innerHTML = `
            <div style="background:#1e293b; padding:25px; border-radius:12px; margin-top:15px; text-align:left; line-height:1.7;">
                ${resultText.replace(/\n/g, '<br>')}
            </div>
        `;

    } catch (err) {
        console.error(err);
        resultBox.innerHTML = `<span style="color:#ef4444;">❌ Gagal terhubung ke Groq AI. Coba lagi.</span>`;
    }
}

// Enter key support
document.getElementById("urlInput").addEventListener("keypress", (e) => {
    if (e.key === "Enter") cekLink();
});