<p align="center">
  <img src="public/logo.png" alt="SubMaker Logo" width="120"/>
</p>

<h1 align="center">SubMaker</h1>

<p align="center">
  <b>AI-Powered Subtitle Translation for Stremio</b><br/>
  Watch any content in your language. Fetch subtitles from multiple sources, translate instantly with AI — without ever leaving your player.
</p>

<p align="center">
  <a href="https://www.gnu.org/licenses/agpl-3.0"><img src="https://img.shields.io/badge/License-AGPL_v3-blue.svg?style=flat-square" alt="License: AGPL v3"/></a>
  <img src="https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen?style=flat-square" alt="Node 20+ (LTS)"/>
  <img src="https://img.shields.io/badge/Stremio-Addon-purple?style=flat-square" alt="Stremio Addon"/>
  <img src="https://img.shields.io/badge/languages-433-orange?style=flat-square" alt="433 Languages"/>
  <img src="https://img.shields.io/badge/AI-10%2B%20providers-ff69b4?style=flat-square" alt="10+ AI Providers"/>
</p>

<p align="center">
  <a href="#-try-it-now">Try It Now</a> •
  <a href="#-features">Features</a> •
  <a href="#-quick-start">Quick Start</a> •
  <a href="#-how-it-works">How It Works</a> •
  <a href="#-troubleshooting">Troubleshooting</a>
</p>

> [!NOTE]
> **Fork Notice**: This repository is a fork of the original [SubMaker by xtremexq](https://github.com/xtremexq/StremioSubMaker). All credits and appreciation go to **xtremexq** for creating SubMaker. This is maintained as a personal project and may or may not receive future updates.

---

## 🎉 Try It Now

**Live instance hosted on Render:**

### **[https://stremiosubmaker-n47r.onrender.com](https://stremiosubmaker-n47r.onrender.com)**

Configure, install, and start translating subtitles in Stremio or Nuvio!

> For self-hosting, see [Quick Start](#-quick-start) below.

---

## ✨ Features

| Category | Highlights |
|----------|------------|
| **Languages** | 197 supported languages (433 for translation) |
| **Subtitle Sources** | OpenSubtitles, SubDL, SubSource, Wyzie, Stremio Community, Subs.ro |
| **AI Translation** | 10+ providers: Gemini 4 & 3.x, OpenAI, Claude, DeepL, DeepSeek, Grok, Mistral, OpenRouter, Cloudflare, Custom/Local |
| **Translation Intelligence** | Smart Media Lore Glossary, Custom Terms Lock, Clean SDH/HI audio cues, CPL line balancing, Proper Nouns localization |
| **Binge-Watching Mode** | Predictive background pre-translation of next episodes (0s wait time) with cross-episode season lore continuity |
| **Smart Caching** | Shared translation database — translate once, benefit everyone |
| **Timestamp Workflows** | XML Tags, JSON, Numbered Timestamps, Send Timestamps to AI |
| **No-Translation Mode** | Just fetch subtitles without translation |
| **Sub Toolbox** | Standalone subtitle file translation & auto-sync web portal |

---

### 🧠 Subtitle & Translation Intelligence

SubMaker features built-in subtitle optimization and context awareness:

- **🎬 Smart Media Lore & Context Glossary**: Automatically queries metadata catalogs (Cinemeta, IMDb, Kitsu) for movie/series synopsis, character names, and relationships, injecting context into AI prompts for lore-accurate translations.
- **🔒 Custom Glossary & Locked Terms**: Define custom term mappings (e.g. `Spice -> Especia`) or protect specific fictional names from translation.
- **🔇 Clean SDH & Hearing-Impaired Cues**: Strips non-dialogue audio descriptions (`[music playing]`, `(screaming)`, `♪ notes`), speaker labels (`JOHN:`), and normalizes shouting ALL-CAPS into natural sentence case.
- **📏 Smart Line-Wrapping (40 CPL)**: Rebalances cues to adhere to streaming readability standards (maximum 40 characters per line, max 2 lines per subtitle) at natural punctuation boundaries.
- **🌐 Localize Proper Nouns**: Optional phonetic adaptation of names and locations to target language orthography (e.g. *Kayce* ➔ *Kejsi*).

### 🍿 Predictive Binge-Watching Mode

- **⚡ Zero-Second Wait Time**: When translating a TV show or anime episode (e.g. `S01E03`), SubMaker automatically schedules a background job to fetch, translate, and cache the next episode (`S01E04`). When you click "Next Episode", the subtitles are instantly ready in cache.
- **📖 Cross-Episode Lore Memory**: Stores established character names, nicknames, and localized terms across episodes in a season to guarantee translation consistency.
- **🛡️ Token Protection**: Strict single-episode lookahead guard ensures no runaway API token usage.

### 🌍 Subtitle Sources

| Provider | Auth Required | Notes |
|----------|---------------|-------|
| OpenSubtitles | Optional (recommended) | V3 or authenticated mode |
| SubDL | API key | [subdl.com/panel/api](https://subdl.com/panel/api) |
| SubSource | API key | [subsource.net](https://subsource.net/) |
| Wyzie Subs | API key | [sub.wyzie.io/redeem](https://sub.wyzie.io/redeem) |
| Stremio Community Subtitles | None | Curated subtitles (beta) |
| Subs.ro | API key | Romanian subtitles (beta) |

### 🤖 AI Translation Providers

| Provider | Notes |
|----------|-------|
| **Google Gemini** | Default, Gemini 4 family (4 Hydrogen, 4 Neon, 4 Carbon) & Gemini 3.x (3.8 Flash, 3.6 Flash, 3.5 Flash-Lite, 3.1 Flash Lite, 3.1 Pro), free tier available, key rotation supported |
| OpenAI | GPT models |
| Anthropic | Claude models |
| DeepL | Traditional translation API |
| DeepSeek | |
| XAI (Grok) | |
| Mistral | |
| OpenRouter | Access multiple models |
| Cloudflare Workers AI | |
| Google Translate | Unofficial, no key needed |
| Custom | Ollama, LM Studio, LocalAI, any OpenAI-compatible API |

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 20+ (LTS recommended, supports Node 22/24) — [nodejs.org](https://nodejs.org)
- **Gemini API Key** — [Get free](https://aistudio.google.com/app/apikey)
- At least one subtitle provider key (optional but recommended)

### Installation

```bash
# Clone and install
git clone https://github.com/0xbajt/StremioSubMaker.git
cd StremioSubMaker
npm install

# Create and configure .env
cp .env.example .env
nano .env

# Start the server
npm start
```

### 🐳 Docker

📦 **[See complete Docker deployment guide →](docs/DOCKER.md)**

### Open Configuration

Visit: **http://localhost:7001**

---

## 🎯 How It Works

```
1. Install SubMaker in Stremio
2. Play content → Subtitles list shows "Make [Language]" buttons
3. Click → Select source subtitle to translate
4. Wait ~1-3 minutes → AI translates in batches
5. Reselect the subtitle → Now translated!
6. Next time? Instant — cached in database
```

### Configuration Steps

1. **Add Subtitle Sources API keys**
2. **Add Gemini API Key** (required for translation)
3. **Select source languages** (translate from)
4. **Select target languages** (translate to)
5. **Click "Install in Stremio"** or copy the URL

### Pro Tips

| Tip | Description |
|-----|-------------|
| **Enable Binge Mode** | Pre-translates next episode in background for instant playback |
| **Clean SDH Cues** | Removes `[laughter]` and sound effects for clean dialogue |
| **Single source language** | Keeps subtitle order consistent |
| **Test sync first** | Try original subtitle before translating |
| **Triple-click** | Forces re-translation if result looks wrong |
| **Use Flash-Lite** | Fastest model, check rate limits |

---

## ⚙️ Configuration Guide

### Sections Overview

| Section | Purpose |
|---------|---------|
| **API Keys** | Subtitle providers and AI translation keys |
| **Languages** | Source (translate from) and target (translate to) |
| **Settings** | Translation behavior, workflows, and caching |

### Key Settings

| Setting | Recommendation |
|---------|----------------|
| Translation Workflow | "XML Tags" for best sync |
| Database Mode | "Use SubMaker Database" for shared caching |
| Binge-Watching Mode | Enable to auto pre-translate next episode ($N+1$) in background |
| Clean SDH Cues | Enable to remove non-speech audio cues (`[music]`, `(cheering)`) |
| Smart Line Wrapping | Enable to optimize readability (max 40 chars/line) |
| Provider Timeout | 12s default, increase to 30s for SCS/Wyzie |
| Mobile Mode | Enable for Android/iOS |

### Advanced Mode

Enable "Advanced Mode" in Other Settings to unlock:
- Batch Context (surrounding context for coherence)
- Mismatch Retries (retry on wrong entry count)
- Gemini Parameters (temperature, top-p, thinking effort)

---

## 🐛 Troubleshooting

> **📖 Full Guide:** [TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md)

### ⏱️ Subtitles Out of Sync?

Test other **Translation Workflow** in Settings:
| Workflow | Description |
|----------|-------------|
| **XML Tags** (default) | Uses XML id tags for reconstruction |
| **Original Timestamps** | Reattaches original timecodes using numbered entries |
| **Send Timestamps to AI** | Trusts AI to preserve timecodes |

### 🔄 Bad / Broken Translation?

1. **Force re-translation** — Triple-click the subtitle (within 6 seconds)
2. **Try a different model** — Switch between Flash-Lite, Flash, or others
3. **Bypass cache** — Enable "Bypass Cache" in Translation Settings

### ❌ Translation Fails / Rate Limits?

1. **Validate API key** — Test at [Google AI Studio](https://aistudio.google.com)
2. **Switch model** — Gemma 27b has higher rate limits than Flash
3. **Enable key rotation** — Add multiple Gemini keys
4. **Use secondary provider** — Enable fallback provider

### 📱 Android, Nuvio & Mobile Players

1. **Enable Mobile Mode** — Check "Mobile Mode" in Other Settings (`/configure`).
2. **Sub-Second Delivery** — SubMaker holds the connection and uses sub-second cache polling (350ms) to deliver the completed translation directly on the first click.
3. **Coalesced Player Requests** — Duplicate/probe requests from players like Nuvio and ExoPlayer coalesce automatically so the active subtitle decoder receives the full subtitle without toggling back and forth.
4. **Use Flash-Lite** — Gemini Flash-Lite models (e.g. `3.5 Flash-Lite`, `3.1 Flash-Lite`) complete in ~1.5–2.5s for seamless playback.

### 💾 Configuration Not Saving?

1. **Verify Token** — Ensure installed token matches config page
2. **Hard refresh** — `Ctrl+F5` (Windows/Linux) or `Cmd+Shift+R` (Mac)
3. **Check console** — `F12` → Console for errors
4. **Try incognito** — Rules out extension conflicts

### ⚡ Reset Everything

Click the **Reset** button at the bottom of the config page.

---

## 🙏 Acknowledgments

**Original Project & Creator**
- **[xtremexq/StremioSubMaker](https://github.com/xtremexq/StremioSubMaker)** — All credits go to **xtremexq** for creating SubMaker.

**Built With**
- [Stremio Addon SDK](https://github.com/Stremio/stremio-addon-sdk) — Addon framework
- [OpenSubtitles](https://www.opensubtitles.com/) — Primary subtitle database
- [SubDL](https://subdl.com/) — Alternative subtitle source
- [SubSource](https://subsource.net/) — Alternative subtitle source
- [Google Gemini](https://ai.google.dev/) — AI translation

**Special Thanks**
- **xtremexq** for the original codebase
- Stremio team for excellent addon SDK
- Google for free Gemini API access
- All subtitle communities
- [ElfHosted](https://elfhosted.com/?utm_source=github&utm_medium=readme&utm_campaign=stremiosubmaker-readme) — Free community hosting

---

## 📧 Support

| Channel | Link |
|---------|------|
| **Issues & Bugs** | [Open an issue](https://github.com/0xbajt/StremioSubMaker/issues) |
| **Documentation** | Open `/configure` for the live interactive config/help page |
| **Community** | [Stremio Discord](https://discord.gg/stremio) • [r/StremioAddons](https://reddit.com/r/StremioAddons) |

---

<p align="center">
  <b>SubMaker</b> — Watch anything. Understand everything.<br/>
  <sub>Made with ❤️ for the Stremio community</sub>
</p>

<p align="center">
  <a href="https://github.com/0xbajt/StremioSubMaker">⭐ Star this repo</a> •
  <a href="https://github.com/0xbajt/StremioSubMaker/issues">🐛 Report Bug</a> •
  <a href="https://github.com/0xbajt/StremioSubMaker/issues">✨ Request Feature</a>
</p>
