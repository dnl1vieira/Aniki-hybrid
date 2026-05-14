# Aniki — Contexto do Projeto

## Visão Geral
App mobile de anime com componente social focado em um círculo pequeno de amigos. Sem algoritmo, sem feed público, sem ruído. Minimalista por design.

**Dev:** Daniel Vieira — Desenvolvedor Sênior iOS (SwiftUI), Carrefour Brasil  
**Stack alvo:** React Native + Expo  
**Auth:** Firebase  
**Dados de anime:** Jikan API (MyAnimeList, gratuita, sem autenticação)  
**Integração streaming:** Deep link para Crunchyroll  
**Social:** Firestore  

---

## Nome
**Aniki** (兄) — gíria japonesa para irmão mais velho, usada de forma carinhosa e informal entre amigos próximos.

---

## Design System

### Paleta — Dark only (sem light mode)
```
bg:           #090909
surface:      #111111
surfaceAlt:   #161616
border:       #222222
borderLight:  #2E2E2E
accent:       #C8C8C8
textPrimary:  #F0F0F0
textSecondary:#888888
textMuted:    #444444
tag:          #141414
```

### Tipografia
```
display: Playfair Display (italic nos títulos)
body:    Outfit
mono:    Space Mono (ratings, labels, timestamps)
```

### Rating
Formato `X/5` — ex: `4/5` com o denominador em textMuted. Sem estrelas, sem pontinhos.

### Princípios visuais
- Dark only, sem exceções
- Cores sóbrias, cinza/preto, zero azul
- Informação direta — sem elementos decorativos desnecessários
- Respiração generosa entre elementos
- Bordas finas (1px) como separadores
- Kanji 兄 como elemento visual da identidade

---

## Telas

### Onboarding
- Splash
- **Login** — botões "Continuar com Apple" e "Continuar com Google". Logo centralizado, tagline, link de termos. Sem email/senha.
- Escolha de username

### App Principal

#### 1. Timeline
Feed de opiniões dos amigos. Vazio por padrão com estado elegante.

**Sistema de spoiler — 3 estados:**
- `safe` → post normal (anime na lista + episódio já visto)
- `spoiler` → post desfocado (anime na lista mas episódio à frente do que assistiu). Botão "quero ver o spoiler" revela ao clicar
- `not_in_list` → post normal + barra embaixo com botão "+ lista"

**Toast de desfazer:** ao adicionar à lista, sobe um toast acima da nav com nome do anime + botão "desfazer". Some após 4 segundos.

#### 2. Descobrir
- Busca via Jikan API
- Tags de gênero filtrável
- Lista numerada de animes em alta
- Rating + link "CR ↗" (deep link Crunchyroll)

#### 3. Minha Lista
Tabs: **Assistindo / Quero ver / Finalizei**
- Estado vazio com kanji 兄 centralizado

#### 4. Perfil
- Avatar com inicial
- Username + bio
- Badge de level: `Lv.3 — Hitori · Que caminha sozinho`
- Barra de progresso fina (altura 2px) até próximo level
- Stats: Assistidos / Episódios / Amigos
- Seção "Recentes"
- Seção "Amigos" com avatares em linha + botão "+" tracejado
- Seção "Jornada" com todos os 10 levels

#### 5. Splash
- Logo centralizado (kanji 兄 + "aniki") em fundo preto
- Barra de loading fina (2px) animada abaixo
- Fade out suave após ~2.5s → entra na Timeline

#### 6. Detalhes do Anime
- Capa grande com overlay escuro + gradiente
- Tags: gênero, ano, estúdio
- Título em Playfair Display italic
- Score MAL (Jikan) + episódios
- Dropdown de status da lista (Assistindo / Quero ver / Finalizei)
- Botão "Crunchyroll ↗" (deep link)
- Sinopse limpa
- Botão "Postar opinião" → abre tela de post
- Seção "o que os aniki acharam" com posts de amigos sobre esse anime
- Nav some ao entrar nessa tela (tela full)

#### 7. Postar Opinião
- Card do anime no topo (capa + título)
- Seletor de nota 1–5 em botões individuais com legenda contextual
- Textarea de opinião (280 chars)
- Campo de episódio limite para controle de spoiler + explicação
- Toggle "Compartilhar com amigos" (aparece na timeline deles)
- Botão "Publicar" desabilitado até nota + texto preenchidos
- Nav some ao entrar nessa tela (tela full)

#### 8. Perfil de Amigo *(a implementar)*
#### 9. Adicionar Amigos *(a implementar)*
#### 10. Notificações *(opcional, v2)*

---

## Sistema de Levels

Baseado em animes concluídos. Progressão visível na seção "Jornada" do perfil.

| Level | Nome | Significado |
|-------|------|-------------|
| Lv.1 | Minarai | Aprendiz |
| Lv.2 | Shoshinsha | Iniciante que desperta |
| Lv.3 | Hitori | Que caminha sozinho |
| Lv.4 | Senshi | Guerreiro |
| Lv.5 | Tatsujin | Expert |
| Lv.6 | Meijin | Mestre reconhecido |
| Lv.7 | Shinigami | Além do comum |
| Lv.8 | Kamisama | Nível divino |
| Lv.9 | Densetsu | Lenda |
| Lv.10 | Mukashi | O que virou mito |

*Lógica de XP por level a definir (ex: Lv.1 = 10 concluídos, Lv.2 = 25... a calibrar).*

---

## Features Core (v1)

- [x] Splash screen com animação
- [x] Lista pessoal com status (Assistindo / Quero ver / Finalizei)
- [x] Timeline com opiniões de amigos
- [x] Sistema de spoiler com blur por episódio
- [x] Toast de desfazer ao adicionar à lista
- [x] Rating 1/5 a 5/5
- [x] Sistema de levels por animes concluídos
- [x] Tela de detalhes do anime (sinopse, score, status, posts de amigos)
- [x] Tela de postar opinião (nota, texto, episódio spoiler, toggle de compartilhamento)
- [x] Deep link para Crunchyroll
- [ ] Login Firebase
- [ ] Busca Jikan API real
- [ ] Adicionar amigos por username/link
- [ ] Notificações (v2)

## Features Brainstorm (v2)

- **"Assistindo junto"** — marcar que você e um amigo estão no mesmo anime
- **Retrospectiva anual** — estilo Spotify Wrapped, minimalista
- **Mood watch** — filtrar por gênero/clima na hora de escolher
- **Widget** — "assistindo agora" na home screen

---

## APIs e Serviços

| Serviço | Uso | Custo |
|---------|-----|-------|
| Jikan API | Dados de anime (busca, detalhes, capa) | Gratuito |
| Firebase Auth | Login/cadastro | Gratuito (tier) |
| Firestore | Posts, lista, amigos, levels | Gratuito (tier) |
| Crunchyroll | Deep link apenas (sem API) | — |

---

## Stack Técnica

```
Framework:    React Native + Expo (Bare Workflow)
Bundler:      Metro (padrão Expo)
Auth:         Firebase Authentication
Database:     Firestore
Anime data:   Jikan API (https://api.jikan.moe/v4)
Navigation:   React Navigation
```

*Repack/Module Federation: fora do escopo para v1. Considerar apenas se escalar para múltiplos times.*

---

## Próximos Passos

1. Setup do projeto Expo + Firebase
2. Navegação base (bottom tabs + stack)
3. Integração Jikan API — tela Descobrir
4. Firebase Auth — login/cadastro
5. Firestore — estrutura de dados (usuários, lista, posts)
6. Timeline com sistema de spoiler
7. Tela de detalhes + postar opinião
8. Sistema de amigos
9. Levels + progresso
