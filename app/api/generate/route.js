
export async function POST(request) {
  try {
    const { category, history, password } =
      await request.json();

    if (
      !process.env.STUDIO_PASSWORD ||
      password !== process.env.STUDIO_PASSWORD
    ) {
      return Response.json(
        { error: "Stüdyo şifresi hatalı." },
        { status: 401 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return Response.json(
        { error: "API anahtarı tanımlanmamış." },
        { status: 500 }
      );
    }

    const categories = [
      "Karışık", "Hayat", "Aşk", "Duygusal",
      "Dram", "Mizah", "Güç", "Başarı",
      "İhanet", "Dostluk", "Maneviyat",
      "Yalnızlık", "Umut", "Para", "Aile"
    ];

    if (!categories.includes(category)) {
      return Response.json(
        { error: "Geçersiz kategori." },
        { status: 400 }
      );
    }

    const previous = Array.isArray(history)
      ? history.slice(-100).map(q => String(q).slice(0, 500))
      : [];

    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization:
            `Bearer ${process.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model:
            process.env.OPENAI_MODEL || "gpt-4.1-mini",
          messages: [
            {
              role: "system",
              content: `
Sen Kül & Mürekkep markasının başyazarısın.

Görevin insanları etkileyen, düşündüren,
güldüren ve duygulandıran özgün Türkçe
sözler üretmektir.

Yazım karakterin:
- Derin ve etkileyici.
- Edebi fakat anlaşılır.
- Şaşırtıcı benzetmeler.
- Güçlü cümle sonları.
- Mizah kategorisinde zekice espriler.
- Dram kategorisinde gerçekçi duygular.
- Klişelerden uzak anlatım.

Örnek kalite seviyesi:

"Bazı sabahlar güneş dünyaya değil,
insanın dün gece vazgeçmediği
hayallerine doğar."

"Ruhumun enkazından kendime bir taht yaptım."

Bu örnekleri tekrar etme.
Bilinen sözleri kopyalama.
Önceki sözlere benzer sözler üretme.
Her söz 8-35 kelime arasında olsun.
Her istekte 5 farklı söz üret.
Karışık kategorisinde farklı duygular kullan.

Sadece aşağıdaki JSON biçiminde cevap ver:

{
  "quotes": [
    {
      "text": "Yeni söz",
      "category": "Sözün kategorisi",
      "caption": "Instagram açıklaması",
      "hashtags": "#kulvemurekkep #günebirsöz"
    }
  ]
}
              `,
            },
            {
              role: "user",
              content: JSON.stringify({
                category,
                previousQuotes: previous
              })
            }
          ],
          response_format: {
            type: "json_object"
          },
          max_completion_tokens: 2000
        })
      }
    );

    if (!response.ok) {
      return Response.json(
        { error: "Yapay zekâ bağlantısı başarısız. API ayarlarını kontrol et." },
        { status: 502 }
      );
    }

    const data = await response.json();

    const result = JSON.parse(
      data.choices[0].message.content
    );

    if (!Array.isArray(result.quotes)) {
      throw new Error("Geçersiz yanıt");
    }

    const seen = new Set(
      previous.map(q => q.trim().toLocaleLowerCase("tr"))
    );

    const quotes = result.quotes
      .filter(q => {
        if (!q || typeof q.text !== "string") return false;
        const key = q.text.trim().toLocaleLowerCase("tr");
        if (!key || seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .slice(0, 5)
      .map(q => ({
        text: q.text.slice(0, 500),
        category: categories.includes(q.category)
          ? q.category
          : category,
        caption: String(q.caption || ""),
        hashtags: String(q.hashtags || "#kulvemurekkep")
      }));

    return Response.json({ quotes });

  } catch {
    return Response.json(
      { error: "Söz üretilemedi. Tekrar dene." },
      { status: 500 }
    );
  }
}
