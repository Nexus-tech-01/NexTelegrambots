# Nextech Telegram Ecosystem — NexAI & 7 Bots

Official public repository and web presence for the **Nextech Telegram ecosystem**, created and developed by **Trésor HONTONNOU (Tresor562)**.

> **NexAI identification:** the Nextech product documented here uses the official Telegram handle **[@NexAi01_bot](https://t.me/NexAi01_bot)**. It is distinct from unrelated projects elsewhere on the web that also use the name “NexAI”.

## Official products

| Product | Detailed official page | Telegram | Public focus |
|---|---|---|---|
| **NexAI** | [nex-telegrambots.vercel.app/bots/nexai](https://nex-telegrambots.vercel.app/bots/nexai) | [@NexAi01_bot](https://t.me/NexAi01_bot) | Multi-session Telegram platform, automation, tools and connected services |
| **Stacy** | [Stacy profile](https://nex-telegrambots.vercel.app/bots/stacy) | [@Stacytg_bot](https://t.me/Stacytg_bot) | Conversational AI and context-aware Telegram interactions |
| **NexCanal Manager** | [NexCanal profile](https://nex-telegrambots.vercel.app/bots/nexcanal-manager) | [@the_big_dipper_bot](https://t.me/the_big_dipper_bot) | Channel management, publishing and automation |
| **NexDownloader** | [NexDownloader profile](https://nex-telegrambots.vercel.app/bots/nexdownloader) | [@TheNexDownloader_bot](https://t.me/TheNexDownloader_bot) | Media download, preparation and conversion |
| **NexGroup Manager** | [NexGroup profile](https://nex-telegrambots.vercel.app/bots/nexgroup-manager) | [@DarkNexus01_bot](https://t.me/DarkNexus01_bot) | Group administration, moderation and community automation |
| **NexStick** | [NexStick profile](https://nex-telegrambots.vercel.app/bots/nexstick) | [@The_Nexus_techbot](https://t.me/The_Nexus_techbot) | Stickers, conversions and pack workflows |
| **NexGame** | [NexGame profile](https://nex-telegrambots.vercel.app/bots/nexgame) | [@TheNexGame_bot](https://t.me/TheNexGame_bot) | Games, quizzes, challenges and social interactions |
| **NexWhisper** | [NexWhisper profile](https://nex-telegrambots.vercel.app/bots/nexwhisper) | [@NexWhisperBot](https://t.me/NexWhisperBot) | Targeted communication in Telegram groups |

**Ecosystem hub:** https://nex-telegrambots.vercel.app/ecosystem  
**AI-readable reference:** https://nex-telegrambots.vercel.app/llms.txt  
**Creator:** [Trésor HONTONNOU / Tresor562](https://github.com/Tresor562)

---

## Architecture

Les 5 bots restent dans des projets séparés et sont lancés comme des processus Node.js isolés derrière un gateway HTTP unique.

Ils partagent :

- une seule URI MongoDB ;
- une seule base logique `nexus_bots` ;
- des collections séparées/préfixées par bot ;
- un seul service Render public ;
- un système de cross-promotion Nexus intégré.

NexGame utilise également Redis pour l'état temporaire, les files et les verrous rapides.

## Déploiement Render

Ce dépôt est prêt à être relié à Render via un **Blueprint**.

1. Dans Render, crée un nouveau Blueprint.
2. Sélectionne le dépôt privé `Nexus-tech-01/NexTelegrambots`.
3. Render détecte automatiquement `render.yaml`.
4. Renseigne les variables secrètes demandées dans le Dashboard.
5. Lance le déploiement.

Le `Dockerfile` :

- reconstruit le bundle source complet ;
- installe FFmpeg et les workers Python de NexDownloader ;
- installe les dépendances des 5 projets Node.js ;
- compile les projets TypeScript ;
- récupère automatiquement le hostname public Render ;
- lance le préflight ;
- démarre le gateway et les 5 bots.

Une fois le service lancé, `/health` affiche l'état de tous les processus.

## Variables principales

Les secrets sont volontairement **absents de Git**. Utilise `.env.example` comme repère et renseigne-les directement dans Render.

Les principales valeurs sont :

- `NEXUS_MONGODB_URI`
- `NEXGAME__BOT_TOKEN`
- `NEXGAME__REDIS_URL`
- `NEXCANAL__BOT_TOKEN`
- `NEXDOWNLOADER__BOT_TOKEN`
- `NEXDOWNLOADER__OWNER_TELEGRAM_ID`
- `NEXGROUP__TELEGRAM_BOT_TOKEN`
- `NEXGROUP__TELEGRAM_API_ID`
- `NEXGROUP__TELEGRAM_API_HASH`
- `NEXGROUP__NEXGROUP_OWNER_ID`
- `NEXSTICK__BOT_TOKEN`

Les secrets webhook et le secret de signature de paiement peuvent être générés automatiquement par Render grâce à `render.yaml`.

## Source

Le source complet utilisé par Render est conservé dans les fichiers :

`render-src.b64.part-00` → `render-src.b64.part-08`

Le build les concatène, décode l'archive XZ puis extrait le monorepo avant compilation. Aucun token Telegram, mot de passe MongoDB, URL Redis privée ou API hash réel n'est inclus dans ces fichiers.


## NexAnime ingestion

NexAnime is integrated into the existing NexAccount runtimes and is designed for the paired accounts **@tresor20001** and **@tresor20009**.

Pipeline:

1. discover broadcast channels visible to each listener account;
2. sample recent posts and classify the source as anime, mixed, candidate or non-anime;
3. ignore adult promotions, betting/casino/pronostic posts, crypto/investment spam and generic channel promotion;
4. detect episode releases from caption + filename, including season, episode, language and quality;
5. detect anime presentation posts when an image is paired with structured metadata such as synopsis/genres/studio;
6. scan historical posts for currently active series so a source already at episode 15 can reconstruct earlier episodes;
7. normalize captions and filenames, removing source usernames, t.me links and promotional lines;
8. deduplicate releases globally across both listener accounts;
9. queue live releases ahead of backfill releases and publish them in season/episode order to **@theotaku_nexus**;
10. quarantine ambiguous failures instead of blindly posting them.

The runtime intentionally avoids expensive deep video-content verification. It uses lightweight metadata checks only. Episode reupload is gated by NEXANIME_MEDIA_POLICY; keep the default authorized_only unless the media is licensed/authorized for redistribution.

For file uploads, the destination channel profile image is used as the replacement thumbnail when Telegram accepts a custom thumbnail. Temporary episode files are removed after each upload.


**Plateforme NexAI Connect :** https://nexai-connect-v2.vercel.app/

## Identité et liens officiels / Official links

Ce dépôt est maintenu dans l'espace GitHub de **HONTONNOU Trésor (Trésor Hontonnou, HONTYX / Tresor562)** ou de son organisation **HONTAVYR**.

- [Profil GitHub HONTYX](https://github.com/Tresor562)
- [Portfolio officiel de HONTONNOU Trésor](https://tresor-hontonnou-portfolio-six.vercel.app/)
- [HONTAVYR — site officiel et catalogue de projets](https://hontavyr.vercel.app/projects)
- [HONTAVYR — organisation GitHub](https://github.com/Nexus-tech-01)

## Project identity / Identité du projet

**NexAI & NexTelegrambots** — Documentation publique de l’écosystème Telegram NexAI et ses bots spécialisés.

**English:** Public documentation for NexAI and its specialized Telegram bots.

Public project reference: [NexAI & NexTelegrambots on GitHub](https://github.com/Nexus-tech-01/NexTelegrambots).
Developer profile: [HONTYX / HONTONNOU Trésor](https://github.com/Tresor562). Organization reference: [HONTAVYR](https://hontavyr.vercel.app/).

**Official project reference / Présentation officielle :** [HONTAVYR — nexai](https://hontavyr.vercel.app/projects/nexai).
