![SAO 100 Floors — Open-Source Aincrad 100-Floor Co-Creation Project](./.github/social-preview.jpg)

# ⚔️ SAO 100 Floors — Open-Source Aincrad 100-Floor Co-Creation Project

> **"It has to be a real floating castle of steel."**
> While true FullDive sensory immersion and real-time physical world simulation await future hardware, global fans and AI-assisted creators can build the complete soul, lore, design specs, and sensory blueprints of all 100 floors today.
>
> 🌱 **Powered by [`The Seed`](https://github.com/waterdolphinkiller/the-seed)** — This repository is **Community World-Pack #001** running on the trademark-free open-source virtual world core [`waterdolphinkiller/the-seed`](https://github.com/waterdolphinkiller/the-seed) (Autonomous Kernel, Seed Nexus cross-world avatar protocol & Web3D runtime).

[繁體中文（Primary）](./README.md) | **English** | [🇯🇵 日本語](./README.ja.md) | [🏰 Interactive 100-Floor Tower](https://waterdolphinkiller.github.io/sao-100-floors/en/) | [🎮 Floor 001 3D World](https://waterdolphinkiller.github.io/sao-100-floors/demos/floor-001/) | [🗺️ Full Game Architecture](./ARCHITECTURE.md) | [Editable Roadmap](./ROADMAP.md) | [100-Floor Index](./floors/INDEX.md) | [🏅 Rewards & Cards](./docs/REWARDS.md) | [⚖️ Lore Edit Policy](./lore/CONFLICT_AND_EDIT_POLICY.md)

---

## 🎮 Not Just Docs — Play Live Right Now! (3 Playable Builds & Builder Hub)

This project is a **Data-Driven Game Architecture**: floor files (`environment.yaml`, `map.yaml`, `frame-data.json`, NPC schedules, world flags) are machine-readable level databases powering **3 real playable builds today**:

| Live Build | Highlights | Play / Source |
| :--- | :--- | :--- |
| **🏰 Floor 001 3D World & Boss Battle** | Zero-install browser Three.js + PBR + HDRI demo: explore Town of Beginnings, parry & `Switch!` against Illfang | **[▶️ Play Now](https://waterdolphinkiller.github.io/sao-100-floors/demos/floor-001/)** · [`docs/demos/floor-001/`](./docs/demos/floor-001/) |
| **☁️ Floor 080 3D Greybox Demo** | Community-built 3D interactive vertical exploration scene by `@jeffery0103` | **[▶️ Play Now](https://waterdolphinkiller.github.io/sao-100-floors/demos/floor-080/)** · [`docs/demos/floor-080/`](./docs/demos/floor-080/) |
| **⚡ Link Start Text-Dive Engine** | Deterministic Python game engine ("engine computes world state, LLM only narrates") loading 30+ real floors | **[📂 Engine & Play Guide](./prototypes/link-start/README.md)** |
| **🛠️ Build Your Own Floor** | Claim a blank floor, reuse shared 3D models/CC0 PBR textures, and join all floor builders | **[⚔️ Claim Floor](https://github.com/waterdolphinkiller/sao-100-floors/issues/new?template=floor-claim.yml)** · **[🎨 3D Asset Registry](./assets/README.md)** · **[📢 Builder Hub #150](https://github.com/waterdolphinkiller/sao-100-floors/discussions/150)** |

---

## 🎬 10-Second Boss Battle Teaser (Floor 1 → 74 → 75 → 100)

<p align="center">
  <a href="https://github.com/waterdolphinkiller/sao-100-floors/raw/main/.github/sao-100-floors-trailer.mp4">
    <img src="./.github/sao-100-floors-trailer.webp" alt="SAO 100 Floors 10s Boss Battle Trailer" width="100%" />
  </a>
</p>

<p align="center">
  ▶️ <a href="https://github.com/waterdolphinkiller/sao-100-floors/raw/main/.github/sao-100-floors-trailer.mp4"><b>Watch / Download 720p HD 10s MP4 with Audio (sao-100-floors-trailer.mp4)</b></a>
</p>

---

## 🏰 Vision

Building just another traditional keyboard-and-mouse MMO misses the dream of the floating steel castle. Instead of rushing into a shallow tech demo, **Phase 0 & Phase 1 focus on everything that is NOT blocked by future FullDive hardware**:

- 📜 **Stories & Quests**: Main story arcs, frontline clearing campaigns, side quests, guild conflicts, and daily life stories.
- 🧑‍🎨 **Characters & AI NPCs**: Frontline players, crafters, merchants, original fan characters, and structured AI NPC persona cards.
- 👹 **Bosses & Ecosystems**: Floor 1–100 Boss mechanics, multi-phase patterns, weaknesses, Last Attack bonuses, and field monster food chains.
- ⚔️ **Skills System**: Magic-free Sword Skills, weapon masteries, and non-combat life skills (smithing, cooking, fishing, intel).
- 🗺️ **Maps & Architecture**: Scale calculations per floor, towns, labyrinths, field biomes, and hidden dungeons.
- 🌦️ **Full-Sensory Environment Specs**: Structured parameters designed for future sensory simulation engines — wind, temperature, humidity, atmospheric pressure, scents, surface textures, lighting, and soundscapes.
- 🎵 **Music & Soundscapes**: Town BGMs, dungeon ambiences, boss battle orchestration briefs, open-license audio/MIDI, and AI music prompts.

---

## 🏛️ 100-Floor Unified Design Bibles (Read Before Building)

Designing 100 unique floors that still feel like **one cohesive floating castle** is harder than coding. Six authoritative bibles keep global contributors and AI tools aligned:

- [**10 Vertical Strata Master Bible**](./lore/STRATA_BIBLE.md): Divides Floors 1–100 into 10 Acts (climate, architectural language, 10%→100% steel visibility) and a 20:50:30 Hero/Signature/Transition pacing model.
- [**Global Progression & Material Curve**](./systems/progression-curve.yaml): Unified F01–F100 level bands, Boss HP bars, metallurgy ladder, and Col economy baselines.
- [**Cross-Floor Story Threads**](./lore/CROSS_FLOOR_THREADS.md): Shared relay arcs (legendary forged blades, inter-floor merchant caravans, Floors 76–100 clearing chronicles).
- [**Narrative Craft Standard & Upgrade Challenge**](./lore/NARRATIVE_CRAFT_STANDARD.md): Frontier multi-agent narrative engineering SOP + 6-dimension rubric + **`[Upgrade Challenge]` evolution rule** so stronger craft can upgrade weaker drafts into Canon v2.0 while honoring pioneers.
- [**3D Art Direction & Photorealistic PBR Bible**](./ART_DIRECTION_BIBLE.md): Locks unified 1m scale, semi-realistic anime-cinema aesthetic, and AI 3D style lock prompts across all 100 floors.
- [**Web 3D Tech Stack & Visual Effects Manual**](./TECH_STACK_AND_ENGINE_MANUAL.md): Production-proven Three.js rendering recipes (including Floor 041's 4× MSAA Contact AO cinema lighting, procedural vertex-baked steel, Floor 001's shared LINK START login & 11-bone auto-rigging, and Floor 080's WebGL2 volumetric clouds).

---

## 🔓 Open Governance (Anyone Can Edit the Plan!)

This repository is community-driven. **Even the roadmap is open to Pull Requests:**

- **Want to change the roadmap or architecture?** Open an issue or submit a Pull Request modifying [`ROADMAP.md`](./ROADMAP.md) or adding an RFC under [`rfcs/`](./rfcs/).
- **Want to adopt a floor?** Check [`floors/INDEX.md`](./floors/INDEX.md), pick an open floor, and open a **Floor Claim** issue.
- **Want to contribute in English?** Although Chinese is the primary discussion language, **English PRs, translations, and floor contributions are warmly welcomed!**

---

## 🏅 Contributor Honours & Live Feedback (You Get More Than a Merged Diff!)

Every player who helps build receives Aincrad-flavoured ceremony and visual feedback (full details in [`docs/REWARDS.md`](./docs/REWARDS.md)):

- 🗿 **Your Name Carved on the Monument of Life, Black Iron Palace**: Your first merged PR permanently engraves you into [`MONUMENT_OF_BUILDERS.md`](./MONUMENT_OF_BUILDERS.md).
- 🏰 **Floor Keeper Naming Rights & a Resident NPC**: Build out a floor and you keep permanent credit for it — and **your own original character becomes a resident NPC in that floor's main town**!
- 🏆 **Last Attack Bonus**: Land the final key PR that lights a floor up as `🟢 Complete` and the LA honour for that floor is yours alone.
- 🪪 **Your Own SAO Player Status Card (SVG)**: An auto-generated NerveGear status card you can drop straight into your GitHub profile.
- ⚡ **SAO System Announcement Bot + Live Tower Lighting**: Opening an issue, raising a PR, or getting one merged triggers a NerveGear system broadcast and lights your floor on the [**Interactive 100-Floor Tower**](https://waterdolphinkiller.github.io/sao-100-floors/) in real time!

<p align="center">
  <a href="./docs/REWARDS.md">
    <img src="./docs/cards/waterdolphinkiller.svg" alt="SAO 100 Floors Player Card Example" width="520" />
  </a>
</p>

---

## 📂 Repository Structure (full breakdown in [`ARCHITECTURE.md`](./ARCHITECTURE.md))

```text
sao-100-floors/
├── ARCHITECTURE.md           # 🌐 Full game architecture + "shared vs per-floor" file ownership map
├── README.md / .en.md / .ja.md # Traditional Chinese / English / Japanese front pages
├── ROADMAP.md                # Living document: the dev plan, editable by community PR
├── CONTRIBUTING.md           # How to join, PR conventions, the Floor Keeper system
├── AI_COLLABORATION.md       # AI-assisted co-creation and quality-control guidelines
├── PLAY_WITH_AI.md           # 🎮 Link Start! Guide to diving in with a live AI session
├── MONUMENT_OF_BUILDERS.md   # 🗿 Black Iron Palace — Monument of Life for builders
├── rfcs/                     # Proposals for major architecture and roadmap changes (RFCs)
├── lore/                     # 🌐 World charter, 10-Act master bible, chronicles, cross-floor threads, craft standard, conflict policy
├── systems/                  # 🌐 Game systems shared server-wide
│   ├── progression-curve.yaml#   Unified F01–F100 numbers, Boss HP bars, metallurgy and economy curves
│   ├── cardinal/             #   Cardinal core systems (sensory bus, ecological balance, NerveGear HUD)
│   ├── combat/               #   SAO core combat laws (sword-skill post-motion, Switch, parry, safe zones, orange/red players)
│   ├── skills/               #   Skill library (limited slots, 0–1000 proficiency, sword skills and life skills)
│   ├── items/                #   Equipment durability/upgrade, crystal system, ores and cooking library
│   ├── bosses/               #   Boss design standards and difficulty curve
│   ├── characters/           #   Cross-floor characters and AI NPC persona card conventions
│   └── guilds/               #   Cross-floor guild and faction archive (KoB / DKB / ALS / original guilds)
├── floors/                   # 🏰 One folder per floor, 1–100, each managed independently
│   ├── INDEX.md              #   100-floor progress overview and claim table
│   └── floor-XXX/            #   README / boss / environment.yaml / audio + quests / npcs / rumors
├── audio/                    # 🌐 Shared audio library (sfx/ common effects + bgm/ tower-wide themes)
├── assets/                   # 🌐 Hosting conventions for lightweight visual, map and 3D assets
├── templates/                # 9 ready-to-use standard templates (floor/script/boss/character/skill/equipment/guild/environment/music)
├── scripts/                  # ⚙️ MIT-licensed automation (validation, site build, Monument sync, 4-tier status card minting)
└── docs/                     # 🌐 The 3D cinematic interactive observatory site (GitHub Pages, bilingual)
```

---

## 🚀 Join the Build in 5 Minutes

```bash
# 1. Fork and clone the repository
git clone https://github.com/waterdolphinkiller/sao-100-floors.git
cd sao-100-floors

# 2. Open the 100-floor index and pick a floor or system to build
#    Use floors/floor-001/ as the reference sample and templates/ for the templates

# 3. Run the local format check
python scripts/validate_floors.py

# 4. Open a Pull Request and let builders worldwide review it!
```

---

## ⚖️ Non-Commercial Fan Project Disclaimer

This is an **unofficial, strictly non-commercial, open-source fan worldbuilding project**.

- *Sword Art Online* and all associated official trademarks and copyrights belong to **Reki Kawahara**, **KADOKAWA / ASCII Media Works**, and **SAO Project**.
- Do **NOT** upload ripped official game assets, anime footage, commercial OST tracks, or copyrighted third-party materials.

## 📜 Dual License

- **Creative Content** (lore, scripts, characters, bosses, maps, sensory environment specs, art, music): [**CC BY-SA 4.0**](./LICENSE-CONTENT)
- **Code, Schemas & Tools** (`scripts/`, validators, future engine adapters): [**MIT License**](./LICENSE-CODE)
