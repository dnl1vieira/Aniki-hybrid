import { useState, useEffect } from "react";

const c = {
  bg: "#090909", surface: "#111111", surfaceAlt: "#161616",
  border: "#222222", borderLight: "#2E2E2E", accent: "#C8C8C8",
  textPrimary: "#F0F0F0", textSecondary: "#888888", textMuted: "#444444", tag: "#141414",
};
const font = {
  display: "'Playfair Display', Georgia, serif",
  body: "'Outfit', system-ui, sans-serif",
  mono: "'Space Mono', monospace",
};

const levels = [
  { lv: 1, name: "Minarai", meaning: "Aprendiz" },
  { lv: 2, name: "Shoshinsha", meaning: "Iniciante que desperta" },
  { lv: 3, name: "Hitori", meaning: "Que caminha sozinho" },
  { lv: 4, name: "Senshi", meaning: "Guerreiro" },
  { lv: 5, name: "Tatsujin", meaning: "Expert" },
  { lv: 6, name: "Meijin", meaning: "Mestre reconhecido" },
  { lv: 7, name: "Shinigami", meaning: "Além do comum" },
  { lv: 8, name: "Kamisama", meaning: "Nível divino" },
  { lv: 9, name: "Densetsu", meaning: "Lenda" },
  { lv: 10, name: "Mukashi", meaning: "O que virou mito" },
];

const myAnimes = [
  { id: 1, title: "Frieren: Beyond Journey's End", watchedEp: 12, totalEp: 28, status: "watching" },
  { id: 4, title: "Ping Pong the Animation", watchedEp: 11, totalEp: 11, status: "finished" },
  { id: 2, title: "Vinland Saga", watchedEp: 48, totalEp: 48, status: "finished" },
];

const allAnimes = [
  { id: 1, title: "Frieren: Beyond Journey's End", score: "5/5", communityScore: 9.3, genre: "Adventure", episodes: 28, year: 2023, studio: "Madhouse", img: "https://cdn.myanimelist.net/images/anime/1015/138006.jpg", status: "watching", synopsis: "Frieren, a elfa maga que sobreviveu à jornada para derrotar o Rei Demônio, reflete sobre o tempo e os companheiros que perdeu. Uma história sobre memória, perda e o que significa estar vivo." },
  { id: 2, title: "Vinland Saga", score: "4/5", communityScore: 8.8, genre: "Historical", episodes: 48, year: 2019, studio: "MAPPA", img: "https://cdn.myanimelist.net/images/anime/1500/103005.jpg", status: "finished", synopsis: "Thorfinn, filho de um lendário guerreiro viking, busca vingança enquanto descobre o verdadeiro significado de força, paz e redenção em um mundo de guerra e violência." },
  { id: 3, title: "Mushishi", score: "5/5", communityScore: 9.1, genre: "Supernatural", episodes: 26, year: 2005, studio: "Artland", img: "https://cdn.myanimelist.net/images/anime/3/26544.jpg", status: "queue", synopsis: "Ginko é um Mushishi, especialista em criaturas primitivas chamadas Mushi. Cada episódio é uma contemplação isolada sobre natureza, existência e o equilíbrio entre o mundo visível e invisível." },
  { id: 4, title: "Ping Pong the Animation", score: "5/5", communityScore: 9.0, genre: "Sports", episodes: 11, year: 2014, studio: "Tatsunoko", img: "https://cdn.myanimelist.net/images/anime/3/58273.jpg", status: "finished", synopsis: "Dois amigos de infância com habilidades e motivações opostas navegam o competitivo mundo do tênis de mesa. Menos sobre esporte, mais sobre identidade e o que nos move." },
  { id: 5, title: "Mob Psycho 100", score: "4/5", communityScore: 8.7, genre: "Action", episodes: 37, year: 2016, studio: "Bones", img: "https://cdn.myanimelist.net/images/anime/8/80356.jpg", status: "watching", synopsis: "Mob é um jovem com poderes psíquicos imensos que escolhe suprimi-los para viver uma vida normal. Uma exploração sobre autoconhecimento, emoções reprimidas e crescimento." },
];

const posts = [
  { id: 1, user: "hiroshi_k", avatar: "H", animeId: 1, anime: "Frieren: Beyond Journey's End", rating: 5, spoilerEp: 20, text: "O episódio 20 me destruiu por dentro. A cena final com Himmel foi a coisa mais linda e triste que já vi em anime. Chorando feio aqui.", time: "2h", img: "https://cdn.myanimelist.net/images/anime/1015/138006.jpg" },
  { id: 2, user: "sakura.watch", avatar: "S", animeId: 2, anime: "Vinland Saga", rating: 4, spoilerEp: null, text: "S2 supera o hype. Thorfinn evoluindo sem uma gota de sangue foi o arco mais pesado que já assisti.", time: "5h", img: "https://cdn.myanimelist.net/images/anime/1500/103005.jpg" },
  { id: 3, user: "kenshin_br", avatar: "K", animeId: 99, anime: "Ping Pong the Animation", rating: 5, spoilerEp: null, text: "Isso não é sobre ping pong. É sobre encontrar quem você é quando para de se importar com o que os outros pensam.", time: "1d", img: "https://cdn.myanimelist.net/images/anime/3/58273.jpg" },
  { id: 4, user: "megumi.exe", avatar: "M", animeId: 999, anime: "Mushishi", rating: 5, spoilerEp: null, text: "Cada episódio é uma meditação. Não assista com pressa.", time: "2d", img: "https://cdn.myanimelist.net/images/anime/3/26544.jpg" },
];

function getSpoilerStatus(post) {
  const inMyList = myAnimes.find(a => a.id === post.animeId);
  if (!inMyList) return "not_in_list";
  if (post.spoilerEp && inMyList.watchedEp < post.spoilerEp) return "spoiler";
  return "safe";
}

// ─── Shared Components ────────────────────────────────────────────────────────

function Logo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ width: 32, height: 32, background: c.surface, border: `1px solid ${c.borderLight}`, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontFamily: font.display, fontSize: 14, color: c.textPrimary, fontStyle: "italic" }}>兄</span>
      </div>
      <span style={{ fontFamily: font.display, fontSize: 20, color: c.textPrimary, letterSpacing: -0.5, fontStyle: "italic" }}>aniki</span>
    </div>
  );
}

function Rating({ value, max = 5 }) {
  return (
    <span style={{ fontFamily: font.mono, fontSize: 11, color: c.accent, letterSpacing: -0.5 }}>
      {value}<span style={{ color: c.textMuted }}>/{max}</span>
    </span>
  );
}

function Avatar({ letter, size = 36 }) {
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: c.surfaceAlt, border: `1px solid ${c.borderLight}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <span style={{ fontFamily: font.display, fontSize: size * 0.38, color: c.accent, fontStyle: "italic" }}>{letter}</span>
    </div>
  );
}

function Label({ children, style = {} }) {
  return (
    <div style={{ fontFamily: font.mono, fontSize: 9, color: c.textMuted, letterSpacing: 3, textTransform: "uppercase", marginBottom: 14, ...style }}>{children}</div>
  );
}

function BackHeader({ title, onBack }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "18px 20px", borderBottom: `1px solid ${c.border}` }}>
      <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", color: c.textMuted, display: "flex", alignItems: "center", gap: 6, padding: 0 }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M19 12H5M5 12l7 7M5 12l7-7" /></svg>
      </button>
      <span style={{ fontFamily: font.display, fontSize: 18, color: c.textPrimary, fontStyle: "italic" }}>{title}</span>
    </div>
  );
}

// ─── Splash Screen ────────────────────────────────────────────────────────────

function SplashScreen({ onDone }) {
  const [phase, setPhase] = useState(0); // 0: logo in, 1: hold, 2: fade out

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 800);
    const t2 = setTimeout(() => setPhase(2), 2200);
    const t3 = setTimeout(() => onDone(), 2800);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  return (
    <div style={{
      position: "fixed", inset: 0, background: c.bg, zIndex: 999,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 0,
      opacity: phase === 2 ? 0 : 1,
      transition: phase === 2 ? "opacity 0.6s ease" : "none",
    }}>
      <div style={{
        opacity: phase >= 0 ? 1 : 0,
        transform: phase >= 0 ? "translateY(0)" : "translateY(12px)",
        transition: "all 0.7s cubic-bezier(0.16,1,0.3,1)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 16,
      }}>
        <div style={{
          width: 72, height: 72, background: c.surface,
          border: `1px solid ${c.borderLight}`, borderRadius: 20,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <span style={{ fontFamily: font.display, fontSize: 34, color: c.textPrimary, fontStyle: "italic" }}>兄</span>
        </div>
        <span style={{ fontFamily: font.display, fontSize: 36, color: c.textPrimary, letterSpacing: -1, fontStyle: "italic" }}>aniki</span>
        <span style={{ fontFamily: font.body, fontSize: 12, color: c.textMuted, letterSpacing: 1 }}>anime com seus aniki</span>
      </div>

      {/* Loading line */}
      <div style={{ position: "absolute", bottom: 60, width: 40, height: 1, background: c.border, borderRadius: 1, overflow: "hidden" }}>
        <div style={{
          height: "100%", background: c.accent, borderRadius: 1,
          width: phase >= 1 ? "100%" : "0%",
          transition: "width 1.2s ease",
        }} />
      </div>
    </div>
  );
}

// ─── Anime Detail Screen ───────────────────────────────────────────────────────

function AnimeDetailScreen({ anime, onBack, onPost }) {
  const myEntry = myAnimes.find(a => a.id === anime.id);
  const [listStatus, setListStatus] = useState(myEntry ? myEntry.status : null);
  const statusLabels = { watching: "Assistindo", finished: "Finalizei", queue: "Quero ver" };

  return (
    <div style={{ paddingBottom: 32, animation: "fadeUp 0.3s ease both" }}>
      {/* Cover image */}
      <div style={{ position: "relative", height: 260, overflow: "hidden" }}>
        <img src={anime.img} alt={anime.title} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.4)" }} onError={e => e.target.style.display = "none"} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(9,9,9,0.3) 0%, rgba(9,9,9,0.95) 100%)" }} />

        {/* Back button */}
        <button onClick={onBack} style={{ position: "absolute", top: 20, left: 20, background: "rgba(9,9,9,0.6)", border: `1px solid ${c.borderLight}`, borderRadius: 10, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", backdropFilter: "blur(8px)" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={c.textSecondary} strokeWidth="1.5"><path d="M19 12H5M5 12l7 7M5 12l7-7" /></svg>
        </button>

        {/* Title block over image */}
        <div style={{ position: "absolute", bottom: 20, left: 20, right: 20 }}>
          <div style={{ display: "flex", gap: 8, marginBottom: 8, flexWrap: "wrap" }}>
            <span style={{ fontFamily: font.body, fontSize: 10, color: c.textMuted, background: c.tag, border: `1px solid ${c.border}`, borderRadius: 4, padding: "2px 8px" }}>{anime.genre}</span>
            <span style={{ fontFamily: font.body, fontSize: 10, color: c.textMuted, background: c.tag, border: `1px solid ${c.border}`, borderRadius: 4, padding: "2px 8px" }}>{anime.year}</span>
            <span style={{ fontFamily: font.body, fontSize: 10, color: c.textMuted, background: c.tag, border: `1px solid ${c.border}`, borderRadius: 4, padding: "2px 8px" }}>{anime.studio}</span>
          </div>
          <h1 style={{ fontFamily: font.display, fontSize: 22, color: c.textPrimary, fontStyle: "italic", lineHeight: 1.2, marginBottom: 8 }}>{anime.title}</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontFamily: font.mono, fontSize: 10, color: c.textMuted }}>MAL</span>
              <span style={{ fontFamily: font.mono, fontSize: 14, color: c.accent }}>{anime.communityScore}</span>
            </div>
            <div style={{ width: 1, height: 12, background: c.border }} />
            <span style={{ fontFamily: font.body, fontSize: 11, color: c.textMuted }}>{anime.episodes} episódios</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "24px 20px 0" }}>

        {/* Action buttons */}
        <div style={{ display: "flex", gap: 10, marginBottom: 28 }}>
          {/* List status */}
          <div style={{ flex: 1, position: "relative" }}>
            <select
              value={listStatus || ""}
              onChange={e => setListStatus(e.target.value || null)}
              style={{
                width: "100%", appearance: "none",
                background: listStatus ? c.surfaceAlt : "none",
                border: `1px solid ${listStatus ? c.borderLight : c.border}`,
                borderRadius: 10, padding: "10px 14px", cursor: "pointer",
                fontFamily: font.body, fontSize: 12,
                color: listStatus ? c.textPrimary : c.textSecondary,
                outline: "none",
              }}
            >
              <option value="">+ Adicionar à lista</option>
              <option value="watching">Assistindo</option>
              <option value="queue">Quero ver</option>
              <option value="finished">Finalizei</option>
            </select>
            <div style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={c.textMuted} strokeWidth="1.5"><path d="M6 9l6 6 6-6" /></svg>
            </div>
          </div>

          {/* Crunchyroll */}
          <button style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: `1px solid ${c.border}`, borderRadius: 10, padding: "10px 14px", cursor: "pointer", fontFamily: font.body, fontSize: 12, color: c.textSecondary, whiteSpace: "nowrap" }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" /></svg>
            Crunchyroll
          </button>
        </div>

        {/* Synopsis */}
        <Label>sinopse</Label>
        <p style={{ fontFamily: font.body, fontSize: 13, color: c.textSecondary, lineHeight: 1.8, marginBottom: 28 }}>{anime.synopsis}</p>

        {/* Post opinion button */}
        <button
          onClick={() => onPost(anime)}
          style={{
            width: "100%", background: "none", border: `1px solid ${c.borderLight}`,
            borderRadius: 12, padding: "14px", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
            fontFamily: font.body, fontSize: 13, color: c.textSecondary,
            transition: "all 0.2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = c.accent; e.currentTarget.style.color = c.textPrimary; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = c.borderLight; e.currentTarget.style.color = c.textSecondary; }}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
          Postar opinião
        </button>

        {/* Community posts */}
        <div style={{ marginTop: 32 }}>
          <Label>o que os aniki acharam</Label>
          {posts.filter(p => p.animeId === anime.id).length === 0 ? (
            <div style={{ textAlign: "center", padding: "32px 0" }}>
              <div style={{ fontFamily: font.body, fontSize: 12, color: c.textMuted }}>nenhuma opinião ainda</div>
            </div>
          ) : posts.filter(p => p.animeId === anime.id).map(post => (
            <div key={post.id} style={{ padding: "14px 0", borderBottom: `1px solid ${c.border}`, display: "flex", gap: 12 }}>
              <Avatar letter={post.avatar} size={32} />
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <span style={{ fontFamily: font.body, fontSize: 12, fontWeight: 600, color: c.textPrimary }}>{post.user}</span>
                  <Rating value={post.rating} />
                  <span style={{ fontFamily: font.mono, fontSize: 10, color: c.textMuted, marginLeft: "auto" }}>{post.time}</span>
                </div>
                <p style={{ fontFamily: font.body, fontSize: 12, color: c.textSecondary, lineHeight: 1.6, margin: 0 }}>{post.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Post Screen ───────────────────────────────────────────────────────────────

function PostScreen({ anime, onBack, onPublish }) {
  const [rating, setRating] = useState(0);
  const [spoilerEp, setSpoilerEp] = useState("");
  const [text, setText] = useState("");
  const [shareWithFriends, setShareWithFriends] = useState(true);
  const canPublish = rating > 0 && text.trim().length > 0;

  return (
    <div style={{ paddingBottom: 40, animation: "fadeUp 0.3s ease both" }}>
      <BackHeader title="Nova opinião" onBack={onBack} />

      <div style={{ padding: "20px 20px 0" }}>

        {/* Anime card */}
        <div style={{ display: "flex", gap: 12, alignItems: "center", padding: "14px", background: c.surface, border: `1px solid ${c.border}`, borderRadius: 12, marginBottom: 28 }}>
          <img src={anime.img} alt="" style={{ width: 40, height: 56, objectFit: "cover", borderRadius: 6, flexShrink: 0 }} onError={e => e.target.style.display = "none"} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: font.body, fontSize: 13, fontWeight: 600, color: c.textPrimary, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{anime.title}</div>
            <div style={{ fontFamily: font.body, fontSize: 11, color: c.textMuted, marginTop: 3 }}>{anime.genre} · {anime.episodes} eps</div>
          </div>
        </div>

        {/* Rating */}
        <Label>sua nota</Label>
        <div style={{ display: "flex", gap: 10, marginBottom: 28 }}>
          {[1, 2, 3, 4, 5].map(n => (
            <button
              key={n}
              onClick={() => setRating(n)}
              style={{
                flex: 1, padding: "12px 0",
                background: rating >= n ? c.surfaceAlt : "none",
                border: `1px solid ${rating >= n ? c.borderLight : c.border}`,
                borderRadius: 10, cursor: "pointer",
                fontFamily: font.mono, fontSize: 13,
                color: rating >= n ? c.textPrimary : c.textMuted,
                transition: "all 0.15s",
              }}
            >
              {n}
            </button>
          ))}
        </div>
        {rating > 0 && (
          <div style={{ fontFamily: font.mono, fontSize: 10, color: c.textMuted, textAlign: "center", marginTop: -20, marginBottom: 24, letterSpacing: 1 }}>
            {rating}/5 {["", "— não curtiu", "— ok", "— bom", "— ótimo", "— obra-prima"][rating]}
          </div>
        )}

        {/* Text */}
        <Label>opinião</Label>
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="o que você achou?"
          maxLength={280}
          style={{
            width: "100%", background: c.surface, border: `1px solid ${c.border}`,
            borderRadius: 12, padding: "14px", outline: "none", resize: "none",
            fontFamily: font.body, fontSize: 13, color: c.textPrimary, lineHeight: 1.7,
            height: 110, boxSizing: "border-box",
          }}
        />
        <div style={{ textAlign: "right", fontFamily: font.mono, fontSize: 9, color: c.textMuted, marginBottom: 28, marginTop: 6 }}>{text.length}/280</div>

        {/* Spoiler ep */}
        <Label>até qual episódio vai seu comentário?</Label>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
          <div style={{ flex: 1, display: "flex", alignItems: "center", background: c.surface, border: `1px solid ${c.border}`, borderRadius: 10, padding: "10px 14px", gap: 8 }}>
            <span style={{ fontFamily: font.mono, fontSize: 10, color: c.textMuted }}>EP</span>
            <input
              type="number"
              value={spoilerEp}
              onChange={e => setSpoilerEp(e.target.value)}
              placeholder={`1 – ${anime.episodes}`}
              min={1}
              max={anime.episodes}
              style={{ background: "none", border: "none", outline: "none", fontFamily: font.mono, fontSize: 13, color: c.textPrimary, width: "100%" }}
            />
          </div>
          <span style={{ fontFamily: font.body, fontSize: 11, color: c.textMuted }}>de {anime.episodes}</span>
        </div>
        <div style={{ fontFamily: font.body, fontSize: 11, color: c.textMuted, marginBottom: 28, lineHeight: 1.5 }}>
          Amigos que ainda não chegaram nesse episódio verão o post desfocado.
        </div>

        {/* Share toggle */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 16px", background: c.surface, border: `1px solid ${c.border}`, borderRadius: 12, marginBottom: 28 }}>
          <div>
            <div style={{ fontFamily: font.body, fontSize: 13, color: c.textPrimary, fontWeight: 500 }}>Compartilhar com amigos</div>
            <div style={{ fontFamily: font.body, fontSize: 11, color: c.textMuted, marginTop: 2 }}>Aparece na timeline deles</div>
          </div>
          <div
            onClick={() => setShareWithFriends(!shareWithFriends)}
            style={{
              width: 44, height: 26, borderRadius: 13,
              background: shareWithFriends ? c.accent : c.border,
              cursor: "pointer", position: "relative", transition: "background 0.2s", flexShrink: 0,
            }}
          >
            <div style={{
              position: "absolute", top: 3, left: shareWithFriends ? 21 : 3,
              width: 20, height: 20, borderRadius: "50%", background: shareWithFriends ? c.bg : c.textMuted,
              transition: "left 0.2s",
            }} />
          </div>
        </div>

        {/* Publish button */}
        <button
          onClick={() => canPublish && onPublish()}
          style={{
            width: "100%", padding: "15px",
            background: canPublish ? c.surfaceAlt : "none",
            border: `1px solid ${canPublish ? c.borderLight : c.border}`,
            borderRadius: 12, cursor: canPublish ? "pointer" : "default",
            fontFamily: font.body, fontSize: 14, fontWeight: 600,
            color: canPublish ? c.textPrimary : c.textMuted,
            transition: "all 0.2s",
          }}
        >
          Publicar
        </button>
      </div>
    </div>
  );
}

// ─── PostCard ──────────────────────────────────────────────────────────────────

function PostCard({ post, onAdd, onAnimeClick }) {
  const [revealed, setRevealed] = useState(false);
  const [added, setAdded] = useState(false);
  const status = getSpoilerStatus(post);
  const isSpoiler = status === "spoiler" && !revealed;
  const notInList = status === "not_in_list";

  function handleAdd() {
    setAdded(true);
    onAdd({ anime: post.anime, onUndo: () => setAdded(false) });
  }

  return (
    <div style={{ borderBottom: `1px solid ${c.border}` }}>
      <div style={{ display: "flex", gap: 12, padding: "18px 20px 0" }}>
        <Avatar letter={post.avatar} />
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <span style={{ fontFamily: font.body, fontSize: 13, fontWeight: 600, color: c.textPrimary }}>{post.user}</span>
            <span style={{ fontFamily: font.mono, fontSize: 10, color: c.textMuted }}>{post.time}</span>
          </div>
          <div
            onClick={() => { const a = allAnimes.find(x => x.id === post.animeId); if (a) onAnimeClick(a); }}
            style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 8, padding: "5px 10px 5px 6px", background: c.tag, border: `1px solid ${c.border}`, borderRadius: 6, cursor: "pointer" }}
          >
            <img src={post.img} alt="" style={{ width: 16, height: 22, objectFit: "cover", borderRadius: 3 }} onError={e => e.target.style.display = "none"} />
            <span style={{ fontFamily: font.body, fontSize: 11, color: c.textSecondary }}>{post.anime}</span>
            <div style={{ width: 1, height: 12, background: c.border }} />
            <Rating value={post.rating} />
          </div>
        </div>
      </div>
      <div style={{ padding: "12px 20px 18px 72px", position: "relative" }}>
        <p style={{ fontFamily: font.body, fontSize: 13, color: c.textSecondary, lineHeight: 1.7, margin: 0, filter: isSpoiler ? "blur(5px)" : "none", userSelect: isSpoiler ? "none" : "auto", transition: "filter 0.3s ease" }}>{post.text}</p>
        {isSpoiler && (
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}>
            <div style={{ fontFamily: font.mono, fontSize: 9, color: c.textMuted, letterSpacing: 2 }}>EP {post.spoilerEp} · SPOILER</div>
            <button onClick={() => setRevealed(true)} style={{ background: "none", border: `1px solid ${c.borderLight}`, borderRadius: 8, padding: "7px 16px", cursor: "pointer", fontFamily: font.body, fontSize: 12, color: c.textSecondary, transition: "all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = c.accent; e.currentTarget.style.color = c.textPrimary; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = c.borderLight; e.currentTarget.style.color = c.textSecondary; }}>
              quero ver o spoiler
            </button>
          </div>
        )}
        {notInList && !isSpoiler && (
          <div style={{ marginTop: 10, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 12px", background: c.surface, border: `1px solid ${c.border}`, borderRadius: 8 }}>
            <span style={{ fontFamily: font.body, fontSize: 11, color: c.textMuted }}>não está na sua lista</span>
            <button onClick={handleAdd} disabled={added} style={{ display: "flex", alignItems: "center", gap: 5, background: added ? c.surfaceAlt : "none", border: `1px solid ${added ? c.borderLight : c.border}`, borderRadius: 6, padding: "5px 10px", cursor: added ? "default" : "pointer", fontFamily: font.body, fontSize: 11, color: added ? c.accent : c.textSecondary, transition: "all 0.2s" }}>
              {added ? "✓ adicionado" : "+ lista"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main Screens ──────────────────────────────────────────────────────────────

function TimelineScreen({ onAdd, onAnimeClick }) {
  return (
    <div style={{ paddingBottom: 90 }}>
      <div style={{ padding: "22px 20px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `1px solid ${c.border}` }}>
        <Logo />
        <div style={{ width: 28, height: 28, borderRadius: "50%", border: `1px solid ${c.border}`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <span style={{ fontSize: 14, color: c.textMuted }}>+</span>
        </div>
      </div>
      <div style={{ margin: "14px 20px", padding: "12px 14px", background: c.surface, border: `1px solid ${c.border}`, borderRadius: 10, display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 3, height: 28, background: c.borderLight, borderRadius: 2, flexShrink: 0 }} />
        <span style={{ fontFamily: font.body, fontSize: 12, color: c.textMuted, lineHeight: 1.5 }}>Posts com spoilers de episódios que você não viu aparecem desfocados.</span>
      </div>
      {posts.map((post, i) => (
        <div key={post.id} style={{ animation: `fadeUp 0.35s ease ${i * 0.07}s both` }}>
          <PostCard post={post} onAdd={onAdd} onAnimeClick={onAnimeClick} />
        </div>
      ))}
      <div style={{ padding: "36px 0", textAlign: "center" }}>
        <span style={{ fontFamily: font.mono, fontSize: 9, color: c.textMuted, letterSpacing: 3 }}>· · ·</span>
      </div>
    </div>
  );
}

function DiscoverScreen({ onAnimeClick }) {
  const [search, setSearch] = useState("");
  const tags = ["Seinen", "Slice of Life", "Sci-Fi", "Drama", "Ação", "Sobrenatural"];
  const filtered = allAnimes.filter(a => a.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ padding: "22px 20px 90px" }}>
      <h2 style={{ fontFamily: font.display, fontSize: 26, color: c.textPrimary, marginBottom: 20, fontStyle: "italic" }}>Descobrir</h2>
      <div style={{ display: "flex", alignItems: "center", gap: 10, background: c.surface, border: `1px solid ${c.border}`, borderRadius: 10, padding: "10px 14px", marginBottom: 18 }}>
        <span style={{ color: c.textMuted, fontSize: 12, fontFamily: font.mono }}>_</span>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="buscar anime..." style={{ background: "none", border: "none", outline: "none", fontFamily: font.body, fontSize: 13, color: c.textPrimary, flex: 1 }} />
      </div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 28 }}>
        {tags.map((tag, i) => (
          <span key={tag} style={{ fontFamily: font.body, fontSize: 11, color: i === 0 ? c.textPrimary : c.textMuted, background: i === 0 ? c.surfaceAlt : "transparent", border: `1px solid ${i === 0 ? c.borderLight : c.border}`, borderRadius: 20, padding: "4px 12px", cursor: "pointer" }}>{tag}</span>
        ))}
      </div>
      <Label>em alta</Label>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {filtered.map((anime, i) => (
          <div key={anime.id} onClick={() => onAnimeClick(anime)} style={{ display: "flex", gap: 14, alignItems: "center", padding: "12px 0", borderBottom: `1px solid ${c.border}`, cursor: "pointer", animation: `fadeUp 0.3s ease ${i * 0.06}s both` }}>
            <span style={{ fontFamily: font.mono, fontSize: 10, color: c.textMuted, width: 16, textAlign: "right", flexShrink: 0 }}>{i + 1}</span>
            <img src={anime.img} alt={anime.title} style={{ width: 38, height: 52, objectFit: "cover", borderRadius: 6, flexShrink: 0 }} onError={e => e.target.style.display = "none"} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: font.body, fontSize: 13, fontWeight: 600, color: c.textPrimary, marginBottom: 3, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{anime.title}</div>
              <div style={{ fontFamily: font.body, fontSize: 11, color: c.textMuted }}>{anime.genre} · {anime.episodes} eps</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6, flexShrink: 0 }}>
              <Rating value={anime.score.split("/")[0]} />
              <div style={{ fontFamily: font.mono, fontSize: 9, color: c.textMuted }}>CR ↗</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ListScreen({ onAnimeClick }) {
  const [active, setActive] = useState(0);
  const listTabs = ["Assistindo", "Quero ver", "Finalizei"];
  const statuses = ["watching", "queue", "finished"];
  const filtered = allAnimes.filter(a => a.status === statuses[active]);

  return (
    <div style={{ padding: "22px 0 90px" }}>
      <div style={{ padding: "0 20px" }}>
        <h2 style={{ fontFamily: font.display, fontSize: 26, color: c.textPrimary, marginBottom: 20, fontStyle: "italic" }}>Minha Lista</h2>
      </div>
      <div style={{ display: "flex", borderBottom: `1px solid ${c.border}`, padding: "0 20px", gap: 28, marginBottom: 24 }}>
        {listTabs.map((tab, i) => (
          <button key={tab} onClick={() => setActive(i)} style={{ background: "none", border: "none", cursor: "pointer", padding: "0 0 12px", fontFamily: font.body, fontSize: 13, fontWeight: 600, color: active === i ? c.textPrimary : c.textMuted, borderBottom: active === i ? `1px solid ${c.accent}` : "1px solid transparent", transition: "all 0.2s" }}>{tab}</button>
        ))}
      </div>
      <div style={{ padding: "0 20px" }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "70px 0" }}>
            <div style={{ fontFamily: font.display, fontSize: 48, color: c.border, marginBottom: 16, fontStyle: "italic" }}>兄</div>
            <div style={{ fontFamily: font.body, fontSize: 13, color: c.textMuted }}>nada por aqui ainda</div>
          </div>
        ) : filtered.map((anime, i) => (
          <div key={anime.id} onClick={() => onAnimeClick(anime)} style={{ display: "flex", gap: 14, alignItems: "center", padding: "14px 0", borderBottom: `1px solid ${c.border}`, cursor: "pointer", animation: `fadeUp 0.3s ease ${i * 0.07}s both` }}>
            <img src={anime.img} alt={anime.title} style={{ width: 42, height: 58, objectFit: "cover", borderRadius: 7, flexShrink: 0 }} onError={e => e.target.style.display = "none"} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: font.body, fontSize: 14, fontWeight: 600, color: c.textPrimary, marginBottom: 4, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{anime.title}</div>
              <div style={{ fontFamily: font.body, fontSize: 11, color: c.textMuted }}>{anime.genre} · {anime.episodes} eps</div>
            </div>
            <Rating value={anime.score.split("/")[0]} />
          </div>
        ))}
      </div>
    </div>
  );
}

function ProfileScreen() {
  const userLevel = levels[2];
  const finishedCount = 47;
  const nextLevelAt = 60;
  const progress = Math.round((finishedCount / nextLevelAt) * 100);
  const stats = [{ label: "Assistidos", value: "47" }, { label: "Episódios", value: "1.2k" }, { label: "Amigos", value: "8" }];

  return (
    <div style={{ paddingBottom: 90 }}>
      <div style={{ padding: "32px 20px 28px", borderBottom: `1px solid ${c.border}` }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 16 }}>
          <Avatar letter="D" size={64} />
          <button style={{ background: "none", border: `1px solid ${c.border}`, borderRadius: 8, padding: "7px 16px", cursor: "pointer", fontFamily: font.body, fontSize: 12, color: c.textSecondary }}>Editar</button>
        </div>
        <div style={{ fontFamily: font.display, fontSize: 22, color: c.textPrimary, fontStyle: "italic", marginBottom: 2 }}>daniel.vieira</div>
        <div style={{ fontFamily: font.body, fontSize: 12, color: c.textMuted, marginBottom: 14 }}>dev de dia, otaku de madrugada</div>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 12px", background: c.surface, border: `1px solid ${c.borderLight}`, borderRadius: 8, marginBottom: 20 }}>
          <span style={{ fontFamily: font.mono, fontSize: 10, color: c.textMuted }}>Lv.{userLevel.lv}</span>
          <div style={{ width: 1, height: 12, background: c.border }} />
          <span style={{ fontFamily: font.body, fontSize: 12, fontWeight: 600, color: c.textPrimary }}>{userLevel.name}</span>
          <div style={{ width: 1, height: 12, background: c.border }} />
          <span style={{ fontFamily: font.body, fontSize: 11, color: c.textMuted, fontStyle: "italic" }}>{userLevel.meaning}</span>
        </div>
        <div style={{ marginBottom: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ fontFamily: font.mono, fontSize: 9, color: c.textMuted, letterSpacing: 1 }}>{finishedCount} concluídos</span>
            <span style={{ fontFamily: font.mono, fontSize: 9, color: c.textMuted, letterSpacing: 1 }}>{nextLevelAt} → Lv.{userLevel.lv + 1}</span>
          </div>
          <div style={{ height: 2, background: c.border, borderRadius: 2, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${progress}%`, background: c.accent, borderRadius: 2 }} />
          </div>
        </div>
        <div style={{ display: "flex" }}>
          {stats.map((s, i) => (
            <div key={s.label} style={{ flex: 1, textAlign: "center", borderRight: i < 2 ? `1px solid ${c.border}` : "none" }}>
              <div style={{ fontFamily: font.mono, fontSize: 20, color: c.textPrimary }}>{s.value}</div>
              <div style={{ fontFamily: font.body, fontSize: 10, color: c.textMuted, marginTop: 3 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding: "22px 20px 0" }}>
        <Label>recentes</Label>
        {allAnimes.slice(0, 3).map(anime => (
          <div key={anime.id} style={{ display: "flex", gap: 14, alignItems: "center", padding: "12px 0", borderBottom: `1px solid ${c.border}` }}>
            <img src={anime.img} alt="" style={{ width: 36, height: 50, objectFit: "cover", borderRadius: 6 }} onError={e => e.target.style.display = "none"} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: font.body, fontSize: 13, fontWeight: 600, color: c.textPrimary, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{anime.title}</div>
              <div style={{ fontFamily: font.body, fontSize: 11, color: c.textMuted, marginTop: 3 }}>{anime.genre}</div>
            </div>
            <Rating value={anime.score.split("/")[0]} />
          </div>
        ))}
      </div>
      <div style={{ padding: "22px 20px" }}>
        <Label>amigos</Label>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          {["H", "S", "K", "M", "R"].map((l, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <Avatar letter={l} size={42} />
              <div style={{ fontFamily: font.body, fontSize: 10, color: c.textMuted, marginTop: 6 }}>{["hiroshi", "sakura", "kensh.", "megu", "ryu"][i]}</div>
            </div>
          ))}
          <div style={{ textAlign: "center" }}>
            <div style={{ width: 42, height: 42, borderRadius: "50%", border: `1px dashed ${c.border}`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
              <span style={{ color: c.textMuted, fontSize: 18 }}>+</span>
            </div>
            <div style={{ fontFamily: font.body, fontSize: 10, color: c.textMuted, marginTop: 6 }}>adicionar</div>
          </div>
        </div>
      </div>
      <div style={{ padding: "0 20px" }}>
        <Label>jornada</Label>
        {levels.map(lv => {
          const isActive = lv.lv === userLevel.lv;
          const isPast = lv.lv < userLevel.lv;
          return (
            <div key={lv.lv} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 0", borderBottom: `1px solid ${c.border}`, opacity: isPast ? 0.4 : 1 }}>
              <span style={{ fontFamily: font.mono, fontSize: 9, color: isActive ? c.accent : c.textMuted, width: 28, flexShrink: 0 }}>Lv.{lv.lv}</span>
              <div style={{ flex: 1 }}>
                <span style={{ fontFamily: font.body, fontSize: 13, fontWeight: isActive ? 700 : 500, color: isActive ? c.textPrimary : c.textSecondary }}>{lv.name}</span>
                <span style={{ fontFamily: font.body, fontSize: 11, color: c.textMuted, marginLeft: 8, fontStyle: "italic" }}>{lv.meaning}</span>
              </div>
              {isActive && <div style={{ width: 6, height: 6, borderRadius: "50%", background: c.accent, flexShrink: 0 }} />}
              {isPast && <span style={{ fontFamily: font.mono, fontSize: 9, color: c.textMuted }}>✓</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Login Screen ─────────────────────────────────────────────────────────────

function LoginScreen({ onLogin }) {
  const [loading, setLoading] = useState(null); // "apple" | "google" | null

  function handleLogin(provider) {
    setLoading(provider);
    setTimeout(() => { setLoading(null); onLogin(); }, 1400);
  }

  return (
    <div style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      justifyContent: "space-between", padding: "0 28px 48px",
      animation: "fadeUp 0.5s ease both",
    }}>
      {/* Top — logo area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
        <div style={{
          width: 80, height: 80, background: c.surface,
          border: `1px solid ${c.borderLight}`, borderRadius: 22,
          display: "flex", alignItems: "center", justifyContent: "center",
          marginBottom: 4,
        }}>
          <span style={{ fontFamily: font.display, fontSize: 38, color: c.textPrimary, fontStyle: "italic" }}>兄</span>
        </div>
        <span style={{ fontFamily: font.display, fontSize: 38, color: c.textPrimary, letterSpacing: -1, fontStyle: "italic" }}>aniki</span>
        <span style={{ fontFamily: font.body, fontSize: 13, color: c.textMuted, textAlign: "center", lineHeight: 1.6, maxWidth: 220, marginTop: 4 }}>
          anime com seus aniki
        </span>
      </div>

      {/* Bottom — auth buttons */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>

        {/* Apple */}
        <button
          onClick={() => handleLogin("apple")}
          style={{
            width: "100%", padding: "15px 20px",
            background: loading === "apple" ? c.surfaceAlt : c.textPrimary,
            border: `1px solid ${c.borderLight}`,
            borderRadius: 14, cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
            fontFamily: font.body, fontSize: 14, fontWeight: 600,
            color: loading === "apple" ? c.textPrimary : c.bg,
            transition: "all 0.2s",
          }}
        >
          {loading === "apple" ? (
            <span style={{ fontFamily: font.mono, fontSize: 11, color: c.textMuted, letterSpacing: 1 }}>entrando...</span>
          ) : (
            <>
              {/* Apple icon */}
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              Continuar com Apple
            </>
          )}
        </button>

        {/* Google */}
        <button
          onClick={() => handleLogin("google")}
          style={{
            width: "100%", padding: "15px 20px",
            background: "none",
            border: `1px solid ${c.borderLight}`,
            borderRadius: 14, cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
            fontFamily: font.body, fontSize: 14, fontWeight: 600,
            color: loading === "google" ? c.textMuted : c.textPrimary,
            transition: "all 0.2s",
          }}
        >
          {loading === "google" ? (
            <span style={{ fontFamily: font.mono, fontSize: 11, color: c.textMuted, letterSpacing: 1 }}>entrando...</span>
          ) : (
            <>
              {/* Google icon */}
              <svg width="16" height="16" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continuar com Google
            </>
          )}
        </button>

        <p style={{ textAlign: "center", fontFamily: font.body, fontSize: 11, color: c.textMuted, lineHeight: 1.6, marginTop: 4 }}>
          Ao entrar você concorda com os{" "}
          <span style={{ color: c.textSecondary, textDecoration: "underline", cursor: "pointer" }}>Termos de Uso</span>
          {" "}e{" "}
          <span style={{ color: c.textSecondary, textDecoration: "underline", cursor: "pointer" }}>Privacidade</span>
        </p>
      </div>
    </div>
  );
}

// ─── App ───────────────────────────────────────────────────────────────────────

const tabs = ["Timeline", "Descobrir", "Lista", "Perfil"];
const tabIcons = [
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 6h16M4 12h16M4 18h10" /></svg>,
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="7" /><path d="m21 21-4-4" /></svg>,
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>,
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" /></svg>,
];

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [toast, setToast] = useState(null);
  const [animeDetail, setAnimeDetail] = useState(null);
  const [postScreen, setPostScreen] = useState(null);

  function handleAdd({ anime, onUndo }) {
    if (window._toastTimer) clearTimeout(window._toastTimer);
    setToast({ anime, onUndo });
    window._toastTimer = setTimeout(() => setToast(null), 4000);
  }

  function handleUndo() {
    if (toast) { toast.onUndo(); setToast(null); }
    if (window._toastTimer) clearTimeout(window._toastTimer);
  }

  function handleAnimeClick(anime) { setAnimeDetail(anime); }
  function handleOpenPost(anime) { setAnimeDetail(null); setPostScreen(anime); }
  function handlePublish() { setPostScreen(null); }

  const showNav = loggedIn && !animeDetail && !postScreen;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital@0;1&family=Outfit:wght@400;500;600&family=Space+Mono&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #090909; }
        input::placeholder { color: #444444; font-family: 'Outfit', sans-serif; font-size: 13px; }
        textarea::placeholder { color: #444444; font-family: 'Outfit', sans-serif; font-size: 13px; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideUp { from { opacity: 0; transform: translate(-50%, 16px); } to { opacity: 1; transform: translate(-50%, 0); } }
        ::-webkit-scrollbar { width: 0px; }
        input[type=number]::-webkit-inner-spin-button { -webkit-appearance: none; }
      `}</style>

      <div style={{ maxWidth: 390, margin: "0 auto", minHeight: "100vh", background: c.bg, position: "relative" }}>

        {/* Splash */}
        {showSplash && <SplashScreen onDone={() => setShowSplash(false)} />}

        {/* Main scroll area */}
        <div style={{ height: "100vh", overflowY: "auto", overflowX: "hidden" }}>
          {!loggedIn ? (
            <LoginScreen onLogin={() => setLoggedIn(true)} />
          ) : animeDetail ? (
            <AnimeDetailScreen anime={animeDetail} onBack={() => setAnimeDetail(null)} onPost={handleOpenPost} />
          ) : postScreen ? (
            <PostScreen anime={postScreen} onBack={() => setPostScreen(null)} onPublish={handlePublish} />
          ) : (
            <>
              {activeTab === 0 && <TimelineScreen onAdd={handleAdd} onAnimeClick={handleAnimeClick} />}
              {activeTab === 1 && <DiscoverScreen onAnimeClick={handleAnimeClick} />}
              {activeTab === 2 && <ListScreen onAnimeClick={handleAnimeClick} />}
              {activeTab === 3 && <ProfileScreen />}
            </>
          )}
        </div>

        {/* Toast */}
        {toast && (
          <div style={{ position: "fixed", bottom: 86, left: "50%", transform: "translateX(-50%)", width: "calc(100% - 40px)", maxWidth: 350, background: c.surfaceAlt, border: `1px solid ${c.borderLight}`, borderRadius: 12, padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", zIndex: 200, animation: "slideUp 0.25s ease both", backdropFilter: "blur(12px)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
              <span style={{ fontSize: 14 }}>✓</span>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontFamily: font.body, fontSize: 12, color: c.textPrimary, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Adicionado à lista</div>
                <div style={{ fontFamily: font.body, fontSize: 11, color: c.textMuted, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{toast.anime}</div>
              </div>
            </div>
            <button onClick={handleUndo} style={{ background: "none", border: `1px solid ${c.borderLight}`, borderRadius: 7, padding: "5px 12px", cursor: "pointer", fontFamily: font.body, fontSize: 12, color: c.textSecondary, flexShrink: 0, marginLeft: 12, transition: "all 0.15s" }}
              onMouseEnter={e => { e.currentTarget.style.color = c.textPrimary; e.currentTarget.style.borderColor = c.accent; }}
              onMouseLeave={e => { e.currentTarget.style.color = c.textSecondary; e.currentTarget.style.borderColor = c.borderLight; }}>
              desfazer
            </button>
          </div>
        )}

        {/* Bottom nav */}
        {showNav && (
          <nav style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 390, background: "rgba(9,9,9,0.94)", backdropFilter: "blur(24px)", borderTop: `1px solid ${c.border}`, display: "flex", padding: "12px 0 22px", zIndex: 100 }}>
            {tabs.map((tab, i) => (
              <button key={tab} onClick={() => setActiveTab(i)} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 5, background: "none", border: "none", cursor: "pointer", color: activeTab === i ? c.textPrimary : c.textMuted, transition: "color 0.2s" }}>
                {tabIcons[i]}
                <span style={{ fontFamily: font.body, fontSize: 9, fontWeight: 600, letterSpacing: 0.5 }}>{tab}</span>
              </button>
            ))}
          </nav>
        )}
      </div>
    </>
  );
}
