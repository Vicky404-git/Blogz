---
title: "How I Turned a 10-Year-Old Dell Into a Home Server"
date: "2026-12-04"
excerpt: "It started with watching random people build NAS servers on YouTube. It ended with a Debian-powered micro-cloud, a homemade GitOps pipeline, and one very stressed dual-core CPU."
---

# How I Turned a 10-Year-Old Dell Into a Home Server

It started with YouTube.

You know those videos where people turn old PCs into NAS servers, build home labs, self-host everything, and basically become their own cloud provider?

Yeah. I watched a bunch of those.

And naturally, my brain went:

*Wait. I have an old Dell laptop lying around. Why the fuck am I not doing this?*

I was getting into Linux, starting random ahh projects, and spending an unhealthy amount of time in the terminal.

*"How hard could it possibly be?"*

Well.

Famous last words.

## The victim: a 10-year-old Dell

The machine wasn't exactly in its prime.

Around 10 years old, broken hinge, aging hardware, and a dual-core CPU that probably wanted retirement years ago.

But it still worked.

So instead of letting it collect dust, I decided to give it a second life as a home server.

The initial plan was pretty straightforward:

- Keep Windows.
- Install Debian alongside it.
- Set up NAS storage.
- Experiment with self-hosted services.
- Access everything remotely.

Basically, a little home lab without spending money on another machine.

I wanted to build the infrastructure my code and data could actually live on, instead of relying entirely on someone else's cloud.

## And then I almost fucked everything up.

The original plan involved dual-booting Windows and Debian.

Simple, right?

**Wrong. Unfortunately.**

We're talking about **310GB of data** here.

10+ years of family photos and videos, some important documents, a bunch of games, and other random shit accumulated over the years.

Not exactly something I could just download again.

During the Debian installation process, things went sideways. The installation failed halfway through.

Then I tried booting into Windows.

**BSOD.**

Beautiful. Just fucking beautiful.

At that point, I genuinely thought I'd lost everything.

Imagine spending years collecting family photos and videos, only to potentially wipe them because you wanted to turn an old laptop into a NAS.

Classic fuck around and find out.

I was genuinely freaking out. I spent the next few hours trying to figure out how to boot into something that would let me inspect the drive.

It was around 4 AM.

Eventually, I found out I could use a live USB to check whether the files were still accessible.

So I downloaded a Debian-KDE live image, grabbed Rufus, made a bootable USB, and fired it up.

And there they were.

**The files were still there.**

All those years of photos, videos, documents, games, and random files. Still intact.

Windows was broken, but the data had survived.

I can't explain how relieved I was.

After checking that everything was still there, I finally went ahead with the installation.

First made Debian KDE, Permanent boot.

Then i3wm.

Windows?

Gone.

The dual-boot idea was officially dead. I wasn't going to waste more time trying to revive it.

And honestly, I didn't really need Windows for what I wanted to build anyway.

## From an old laptop to a tiny cloud

Once Debian was running, the fun part actually began.

Yet b4 doing anything else i watched YouTube, at that time NASA's Artemis was launched.

I started setting up the services I wanted, and watched Artemis.

The idea was simple: have my own storage, media server, and remote access without depending on several different cloud services.

Here's what I ended up running:

- **Debian 13** — the base operating system.
- **Samba** — local network storage.
- **Immich** — self-hosted photo and video management.
- **Jellyfin** — my personal media server.
- **Tailscale** — secure access to my home network from anywhere.
- **Docker** — containerizing the services.

Immich also has its PostgreSQL and Redis dependencies running alongside it.

Nothing particularly fancy, but it was exactly what I wanted.

I could store files, browse my photos, stream media, and access the machine remotely.

All from a laptop that was otherwise destined to collect dust.

## I got tired of manually deploying shit

Running services is fun.

Updating and maintaining them manually? Not so much.

I didn't want to SSH into the server every time I made a change.

So I built a tiny GitOps workflow.

No Jenkins. No GitHub Actions. No heavyweight orchestration tools.

Just Git and Bash.

I initialized a bare Git repository directly on the Dell server and wrote a custom `post-receive` hook.

Now, from my main machine, I can simply run:

```bash
git push production master
```

The server receives the push, checks out the updated files into the live directory, and runs:

```bash
docker compose down
docker compose up -d
```

That's it.

A tiny homemade deployment pipeline.

Not revolutionary, but it works. And I like knowing exactly what's happening underneath instead of introducing another service just to automate a few commands.

## 15,000+ photos vs. a dual-core CPU

Then came the real stress test.

Immich.

I started ingesting more than 15,000 photos.

And holy shit.

That poor dual-core CPU.

The machine was fighting for its fucking life processing everything.

I also experimented with using the dedicated AMD Radeon R5 M330 GPU for machine-learning tasks like facial recognition.

That didn't go particularly well. The container kept crashing, so I eventually commented out the Immich machine-learning service in Docker Compose.

For now, the CPU is doing the heavy lifting.

Meanwhile, Jellyfin uses Intel Quick Sync for hardware transcoding.

It's not fast. It's not particularly elegant.

But it's getting there.

## So, was it worth it?

I'd say yes.

I started this because I kept watching random people build NAS servers on YouTube and thought it would be cool to have one of my own.

Somewhere along the way, I nearly gave myself a heart attack over 310GB of data, abandoned Windows, installed Debian, customized it with i3wm, set up Docker services, configured remote access, and built a homemade Git-based deployment pipeline.

All on a decade-old laptop.

It's not a massive server rack. It's not a Kubernetes cluster. It's not enterprise infrastructure.

It's just an old Dell doing things I didn't originally think it could do.

And that's what makes it fun.

Would I recommend experimenting with your only copy of 10 years of family photos?

**FUCK NO. BACK UP YOUR DATA.**

Anyway, the Dell lives.

Windows is in the graveyard.

And the dual-core CPU is still processing those 15,000+ photos.

---

**Hardware:** ~10-year-old Dell laptop

**Stack:** Debian 13, i3wm, Docker, Samba, Immich, Jellyfin, Tailscale

**Automation:** Custom GitOps using a bare Git repository and `post-receive` hook

**Repository:** [Vicky404-git/dell-e-port](https://github.com/Vicky404-git/dell-e-port)

*Some things became projects. Some became poems. Some became nothing.*
