(function attachGeminiClient() {
    async function callGeminiAPI(input, isJson = false) {
        const parts = typeof input === "string" ? [{ text: input }] : input;

        const response = await fetch("/api/gemini", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ parts, isJson }),
        });

        if (response.ok) {
            return await response.json();
        }

        const result = await response.json().catch(() => ({}));
        if (response.status === 404 || response.status === 405) {
            throw new Error("The /api/gemini backend endpoint is not running on this host. Start the Node/Docker server with GEMINI_API_KEY configured in placement-prep/.env.");
        }

        throw new Error(result.error || `Gemini request failed (${response.status}).`);
    }

    window.callGeminiAPI = callGeminiAPI;
})();
