
"use client";

import { useState, useRef, useEffect } from "react";

const categories = [
  "Karışık", "Hayat", "Aşk", "Duygusal",
  "Dram", "Mizah", "Güç", "Başarı",
  "İhanet", "Dostluk", "Maneviyat",
  "Yalnızlık", "Umut", "Para", "Aile"
];

const themes = {
  "Siyah Altın": ["#101010", "#c5a36a", "#f5efe5"],
  "Gece": ["#101c30", "#91acc9", "#ffffff"],
  "Romantik": ["#43242f", "#e1b3ba", "#fff0eb"],
  "Minimal": ["#eee7da", "#8a7051", "#302820"],
  "Zümrüt": ["#102e26", "#c9b47a", "#ffffff"],
  "Bordo": ["#350e18", "#d2ac80", "#ffffff"],
  "Kahve": ["#30241d", "#d7b28a", "#fff4e8"],
  "Kül": ["#292929", "#aaaaaa", "#ffffff"]
};

const automaticThemes = {
  Hayat: "Siyah Altın",
  Aşk: "Romantik",
  Duygusal: "Bordo",
  Dram: "Gece",
  Mizah: "Minimal",
  Güç: "Siyah Altın",
  Başarı: "Zümrüt",
  İhanet: "Kül",
  Dostluk: "Kahve",
  Maneviyat: "Zümrüt",
  Yalnızlık: "Gece",
  Umut: "Minimal",
  Para: "Siyah Altın",
  Aile: "Kahve"
};

export default function Home() {
  const canvas = useRef(null);

  const [category, setCategory] = useState("Karışık");
  const [theme, setTheme] = useState("Otomatik");
  const [format, setFormat] = useState("post");
  const [fontSize, setFontSize] = useState(64);
  const [font, setFont] = useState("Georgia");
  const [photo, setPhoto] = useState("");
  const [darkness, setDarkness] = useState(55);
  const [position, setPosition] = useState(50);
  const [password, setPassword] = useState("");
  const [quotes, setQuotes] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [quote, setQuote] = useState({
    text: "Bazı sabahlar güneş dünyaya değil, insanın dün gece vazgeçmediği hayallerine doğar.",
    category: "Hayat",
    caption: "Bugün hayallerine bir şans daha ver.",
    hashtags: "#kulvemurekkep #günebirsöz"
  });

  useEffect(() => {
    try {
      setHistory(
        JSON.parse(
          localStorage.getItem("km-history") || "[]"
        )
      );
    } catch {}
  }, []);

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;

    setReady(false);

    const ctx = c.getContext("2d");
    const w = 1080;
    const h = format === "story" ? 1920 : 1350;

    c.width = w;
    c.height = h;

    const selectedTheme =
      theme === "Otomatik"
        ? automaticThemes[quote.category] || "Siyah Altın"
        : theme;

    const [bg, accent, foreground] =
      themes[selectedTheme];

    let cancelled = false;

    function draw(img) {
      if (cancelled) return;

      const gradient = ctx.createLinearGradient(
        0, 0, w, h
      );

      gradient.addColorStop(0, bg);
      gradient.addColorStop(1, bg);

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);

      if (img) {
        const scale = Math.max(
          w / img.width,
          h / img.height
        );

        const iw = img.width * scale;
        const ih = img.height * scale;

        ctx.drawImage(
          img,
          (w - iw) / 2,
          (h - ih) / 2,
          iw,
          ih
        );

        ctx.fillStyle =
          `rgba(0,0,0,${darkness / 100})`;

        ctx.fillRect(0, 0, w, h);
      }

      const ink = img ? "#ffffff" : foreground;

      ctx.strokeStyle = accent;
      ctx.lineWidth = 2;

      ctx.strokeRect(
        42, 42, w - 84, h - 84
      );

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      ctx.fillStyle = accent;
      ctx.font = "28px Arial";

      ctx.fillText(
        "K Ü L  &  M Ü R E K K E P",
        w / 2,
        150
      );

      let size = fontSize;
      let lines = [];

      function wrapText() {
        ctx.font = `${size}px ${font}`;
        lines = [];

        let line = "";

        for (const word of quote.text.split(/\s+/)) {
          const test =
            line ? `${line} ${word}` : word;

          if (
            ctx.measureText(test).width > 850 &&
            line
          ) {
            lines.push(line);
            line = word;
          } else {
            line = test;
          }
        }

        if (line) lines.push(line);
      }

      wrapText();

      while (
        lines.length * size * 1.4 > h * 0.48 &&
        size > 20
      ) {
        size -= 2;
        wrapText();
      }

      const lineHeight = size * 1.4;

      const textHeight =
        Math.max(0, lines.length - 1) * lineHeight;

      const minCenter = 320 + textHeight / 2;
      const maxCenter = h - 300 - textHeight / 2;

      const centerY =
        minCenter +
        Math.max(0, maxCenter - minCenter) *
        position / 100;

      const startY = centerY - textHeight / 2;

      ctx.fillStyle = accent;
      ctx.font = "120px Georgia";

      ctx.fillText(
        "“",
        w / 2,
        startY - 110
      );

      ctx.fillStyle = ink;
      ctx.font = `${size}px ${font}`;

      lines.forEach((line, i) => {
        ctx.fillText(
          line,
          w / 2,
          startY + i * lineHeight,
          850
        );
      });

      ctx.fillStyle = accent;

      ctx.fillRect(
        w / 2 - 45,
        h - 240,
        90,
        2
      );

      ctx.font = "26px Arial";

      ctx.fillText(
        "GÜNE BİR SÖZ",
        w / 2,
        h - 180
      );

      ctx.font = "20px Arial";

      ctx.fillText(
        (quote.category || category)
          .toLocaleUpperCase("tr"),
        w / 2,
        h - 130
      );

      setReady(true);
    }

    if (photo) {
      const img = new Image();

      img.onload = () => draw(img);
      img.onerror = () => draw(null);
      img.src = photo;

    } else {
      draw(null);
    }

    return () => {
      cancelled = true;
    };

  }, [
    quote, theme, format, fontSize,
    font, photo, darkness, position, category
  ]);

  async function generate() {
    setLoading(true);
    setError("");
    setNotice("");

    try {
      const response = await fetch(
        "/api/generate",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            category,
            password,
            history: history.map(q => q.text)
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error);
      }

      if (!data.quotes?.length) {
        throw new Error(
          "Yeni söz bulunamadı. Tekrar dene."
        );
      }

      setQuotes(data.quotes);
      setQuote(data.quotes[0]);

      const updated = [
        ...history,
        ...data.quotes
      ].slice(-1000);

      setHistory(updated);

      try {
        localStorage.setItem(
          "km-history",
          JSON.stringify(updated)
        );
      } catch {
        setNotice(
          "Tarayıcı arşivi kaydedilemedi."
        );
      }

    } catch (e) {
      setError(e.message);

    } finally {
      setLoading(false);
    }
  }

  function downloadPhoto() {
    if (!ready || !canvas.current) return;

    canvas.current.toBlob(blob => {
      if (!blob) {
        setError("Fotoğraf oluşturulamadı.");
        return;
      }

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");

      a.href = url;

      a.download =
        `kul-ve-murekkep-${Date.now()}.jpg`;

      document.body.appendChild(a);
      a.click();
      a.remove();

      setTimeout(
        () => URL.revokeObjectURL(url),
        30000
      );

      setNotice(
        "JPG fotoğraf indirme işlemi başlatıldı."
      );

    }, "image/jpeg", 1.0);
  }

  async function sharePhoto() {
    if (!ready || !canvas.current) return;

    try {
      const blob = await new Promise(resolve => {
        canvas.current.toBlob(
          resolve,
          "image/jpeg",
          1.0
        );
      });

      if (!blob) {
        throw new Error("Fotoğraf oluşturulamadı.");
      }

      const file = new File(
        [blob],
        `kul-ve-murekkep-${Date.now()}.jpg`,
        { type: "image/jpeg" }
      );

      if (
        navigator.share &&
        navigator.canShare?.({ files: [file] })
      ) {
        await navigator.share({
          files: [file]
        });
      } else {
        downloadPhoto();
      }

    } catch (e) {
      if (e.name !== "AbortError") {
        downloadPhoto();
      }
    }
  }

  function uploadPhoto(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Lütfen bir fotoğraf seç.");
      return;
    }

    if (file.size > 20 * 1024 * 1024) {
      setError("Fotoğraf 20 MB altında olmalı.");
      return;
    }

    setError("");

    const reader = new FileReader();

    reader.onload = () => {
      setPhoto(String(reader.result));
    };

    reader.onerror = () => {
      setError("Fotoğraf okunamadı.");
    };

    reader.readAsDataURL(file);
  }

  async function copyCaption() {
    try {
      await navigator.clipboard.writeText(
        `${quote.caption || ""}\n\n${quote.hashtags || ""}`
      );

      setNotice("Instagram açıklaması kopyalandı.");

    } catch {
      setError("Açıklamayı elle kopyalayabilirsin.");
    }
  }

  return (
    <main>

      <header>
        <div className="logo">
          ✒ KÜL & MÜREKKEP
        </div>

        <p>YAPAY ZEKÂ İÇERİK STÜDYOSU</p>

        <span className="slogan">
          Herkes konuşur, bazı cümleler hükmeder.
        </span>
      </header>

      <div className="workspace">

        <section className="panel">

          <h2>İçerik oluştur</h2>

          <label>Stüdyo şifresi</label>

          <input
            type="password"
            value={password}
            onChange={e =>
              setPassword(e.target.value)
            }
            placeholder="Şifreni gir"
          />

          <label>Söz kategorisi</label>

          <div className="categories">

            {categories.map(c => (
              <button
                key={c}
                className={
                  category === c ? "active" : ""
                }
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}

          </div>

          <button
            className="primary"
            onClick={generate}
            disabled={loading}
          >
            {loading
              ? "Yapay zekâ yazıyor..."
              : "✦ Yeni sözler üret"}
          </button>

          {error && (
            <p className="error">{error}</p>
          )}

          {quotes.length > 0 && (
            <label>Üretilen sözler</label>
          )}

          {quotes.map((q, i) => (
            <button
              className={
                "quote-option " +
                (quote.text === q.text
                  ? "selected"
                  : "")
              }
              key={i}
              onClick={() => setQuote(q)}
            >
              <small>{q.category}</small>
              {q.text}
            </button>
          ))}

          <label>Sözü düzenle</label>

          <textarea
            rows={5}
            maxLength={500}
            value={quote.text}
            onChange={e =>
              setQuote({
                ...quote,
                text: e.target.value
              })
            }
          />

          <label>Görsel tasarımı</label>

          <select
            value={theme}
            onChange={e =>
              setTheme(e.target.value)
            }
          >
            <option>Otomatik</option>

            {Object.keys(themes).map(t => (
              <option key={t}>{t}</option>
            ))}
          </select>

          <label>Instagram boyutu</label>

          <select
            value={format}
            onChange={e =>
              setFormat(e.target.value)
            }
          >
            <option value="post">
              Gönderi — 1080 × 1350
            </option>

            <option value="story">
              Hikâye — 1080 × 1920
            </option>
          </select>

          <label>Yazı karakteri</label>

          <select
            value={font}
            onChange={e =>
              setFont(e.target.value)
            }
          >
            <option value="Georgia">
              Klasik
            </option>

            <option value="Arial">
              Modern
            </option>

            <option value="Times New Roman">
              Edebi
            </option>

            <option value="Courier New">
              Daktilo
            </option>
          </select>

          <label>Yazı boyutu: {fontSize}</label>

          <input
            type="range"
            min="36"
            max="100"
            value={fontSize}
            onChange={e =>
              setFontSize(Number(e.target.value))
            }
          />

          <label>Yazının konumu</label>

          <input
            type="range"
            min="0"
            max="100"
            value={position}
            onChange={e =>
              setPosition(Number(e.target.value))
            }
          />

          <label>Kendi fotoğrafını yükle</label>

          <input
            type="file"
            accept="image/*"
            onChange={uploadPhoto}
          />

          {photo && (
            <>
              <label>
                Fotoğraf karartma: %{darkness}
              </label>

              <input
                type="range"
                min="0"
                max="90"
                value={darkness}
                onChange={e =>
                  setDarkness(Number(e.target.value))
                }
              />

              <button
                onClick={() => setPhoto("")}
              >
                Fotoğrafı kaldır
              </button>
            </>
          )}

        </section>

        <section className="panel preview">

          <h2>Instagram önizleme</h2>

          <canvas ref={canvas} />

          <p className="quality">
            HD FOTOĞRAF · JPG
          </p>

          <div className="actions">

            <button
              className="primary"
              onClick={downloadPhoto}
              disabled={!ready}
            >
              ↓ Fotoğrafı İndir
            </button>

            <button
              onClick={sharePhoto}
              disabled={!ready}
            >
              Paylaş
            </button>

          </div>

          {notice && (
            <p className="notice">
              {notice}
            </p>
          )}

          <label>Instagram açıklaması</label>

          <textarea
            rows={3}
            value={quote.caption || ""}
            onChange={e =>
              setQuote({
                ...quote,
                caption: e.target.value
              })
            }
          />

          <label>Hashtagler</label>

          <textarea
            rows={3}
            value={quote.hashtags || ""}
            onChange={e =>
              setQuote({
                ...quote,
                hashtags: e.target.value
              })
            }
          />

          <button
            className="full"
            onClick={copyCaption}
          >
            Açıklamayı kopyala
          </button>

        </section>

      </div>

      <section className="panel archive">

        <h2>Söz arşivi ({history.length})</h2>

        {history.length === 0 && (
          <p>Henüz kayıtlı söz yok.</p>
        )}

        {history.slice().reverse().map((q, i) => (
          <button
            className="quote-option"
            key={i}
            onClick={() => {
              setQuote(q);
              window.scrollTo({
                top: 0,
                behavior: "smooth"
              });
            }}
          >
            <small>{q.category}</small>
            {q.text}
          </button>
        ))}

      </section>

      <footer>
        KÜL & MÜREKKEP © 2026
      </footer>

    </main>
  );
}
