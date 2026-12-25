---
title: "Building Sōzō's Frontend"
date: "2026-12-25"
excerpt: "Resurrecting a broken 1st-year Flask project to wrap Sōzō v2 in a web UI and host it online for free."
---

## What was SoulTrak

SoulTrak was an AI-powered life planner—a first-year project I built when I was still figuring things out.

**Tech stack:**
- **Frontend:** HTML, CSS, JS
- **Backend:** Python, Flask, Pandas, Groq

In the repo you can still see the `vectorstore` directory inside `SoulTrak/ai_brian/`. Yeah, I used RAG for it back then. It had problems, I forgot half of how it worked, and I don't even have that original pipeline code anymore—all that survived is what's sitting in the repo.

I originally made it as a personal tracking project in first year. Here is how the old files were split:

1. **Web app:**
   - `UI/serversoul.py` — served the home, dashboard, progress, settings, and AI pages.
   - `UI/templates/` — held the HTML webpages.
   - `UI/static/` — held the 2 CSS files for the *Solo Leveling* and *Dark Souls* themes.
   - `UI/fonts/` — had *Pixelated Kisses got me goin' insane...* fuck... Pixelated Font (`Silkscreen` & `VT323`).
2. **Tracking utilities:**
   - `data_mng/data_manage.py` — initialized CSV data, edited logs, and pulled summaries.
   - `data_mng/trak_utils.py` — calculated streaks and plotted weekly activity.
3. **AI stuff:**
   - `ai_brian/A-Implementation.py` — a basic chat chain used for testing.
   - `ai_brian/csvpln.py` — sent up to the latest 50 CSV rows to Groq.
   - `ai_brian/prompt_templates.py` — prompts for daily feedback, weekly reflection, time management, motivation, and planning.
   - `ai_brian/run_brian.py` — ran daily feedback.

And yeah, the code was broken like thou and I :(  
It was really just a sandbox for whatever I had learned in first year. That was SoulTrak.

---

## What I've done

> *What I've done; I'll face myself to cross out what I've become...* Fuck.

Yesterday, `2026-12-24`, I tagged and released **Sōzō v2.0.0**. Right after that, it hit me: a terminal CLI is great at my desk, but if I want to use this every day once the new semester starts in January, I need to log stuff and check my timeline from my phone too.

Instead of building a whole React frontend from scratch, I created a `feat/sozo-backend` branch on SoulTrak and linked Sōzō directly into it as an editable package—no cloning `SOZO` inside `SoulTrak`, no duplicating the database:

```bash
uv pip install -e /home/vicky-404/Desktop/Projects/SOZO
```

Then I fired up **OpenCode** to refactor `SoulTrak/UI`—yeah, vibe-coded the HTML/CSS rewiring because rewriting Jinja tables by hand was boring. I left `SOZO` itself untouched and only rewired `SoulTrak/UI`:

- **`UI/serversoul.py`:** Replaced all the old Pandas/CSV calls with direct imports from `sozo.core.services`, `sozo.core.kosmo`, `sozo.core.ai`, and `sozo.core.database`. Added a `SOULTRAK_PIN` session lock so strangers can't touch my logs, plus a Groq API key override in `/settings`.
  
- **`UI/templates/` (`dash.html`, `ai.html`, `settings.html`, `index.html`):** Rebuilt the views to render Sōzō's SQLite event tuples `(id, timestamp, category, value, remind, tags, files, relates_to)`, quick capture, natural-language logging, pattern stats, reflections, and `Kosmo` auto-scheduling.
  
- **`UI/static/` (`style-solo.css`, `style-dark.css`):** Kept the violet *Solo* and ember *Dark* themes alive, cleaned up the card/table layout, and loaded `Silkscreen` and `VT323` cleanly.
  

## How it works now

Locally, both the `sozo` CLI and SoulTrak read and write the exact same `~/.sozo/sozo.db` concurrently via SQLite `WAL` mode.

To get it online 24/7 for free, I deployed it to a **Hugging Face Space** (`omega100/Sozo`):


```Plaintext
Phone / Browser (PIN locked)
       ↓
Hugging Face Space (Gradio SDK → app.py → a2wsgi)
       ↓
Flask Router (UI/serversoul.py)
       ↓
Sōzō Core (services.py / kosmo.py / ai.py)
       ↓
SQLite (WAL mode) ⇄ backup_database() ⇄ Private GitHub Repo (sozo-db-store)
```

## Things that broke during deployment

Nothing deploys cleanly on the first push:

1. **Free container disk wipes `sozo.db`:** Hugging Face Spaces reset local files on restart. I added `pull_db_from_github()` on startup and `push_db_to_github()` (using Sōzō's `backup_database()`) after every `/add`, `/log`, and `/schedule` action to snapshot `sozo.db` into a private GitHub repo.
   
2. **Binary push rejection:** HF's pre-receive hook blocked my push because 1st-year commits still had `.vs/` cache files and `.ttf` font binaries in Git history. Solved it by pushing a clean orphan `hf-deploy` branch with only the active web files.
   
3. **Port `7860` collision (`Errno 98`) & ZeroGPU check:** Docker Spaces require PRO, so I used the free Gradio SDK and bridged Flask with `a2wsgi` + `FastAPI` inside `app.py`. Gradio 6 immediately fought over port `7860` and demanded a `@spaces.GPU` function—fixed by turning off `ssr_mode`, neutralizing `demo.launch`, and registering a hidden GPU stub.
   
4. **Groq JSON shape quirk:** Single-sentence logs occasionally came back as a flat JSON object instead of `{"events": [...]}`. Patched `parse_natural_language_events()` in `SOZO` (`4f8885e`) to accept both.

Damn deez took time...
   

## What's next

Right now it's live on both my laptop and phone. Git-backed SQLite works great for one user, though if 5–10 friends wanted to use it at the same time, concurrent writes would collide on `git push`—fixing that later means swapping Git sync for a hosted DB like Turso or Neon with per-user accounts.

Before January hits, I'm jumping back to `SOZO` for `v3`: a persistent `sozo chat` loop and Google Calendar sync into `Kosmo`.

- [Sōzō on GitHub](https://github.com/Vicky404-git/SOZO)
  
- [SoulTrak on GitHub](https://github.com/Vicky404-git/SoulTrak/tree/feat/sozo-backend)
