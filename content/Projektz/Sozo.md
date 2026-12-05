---
title: "Why I Started Building Sōzō"
date: "2026-12-02"
excerpt: "A CLI project about turning scattered thoughts, random ideas and daily actions into something meaningful."
---

# Why I Started Building Sōzō

I don't know if I have a productivity problem or if I just like building tools that are supposed to fix my productivity problems.

Anyway, that's how Sōzō came into the picture.

I've always had random ideas, thoughts, things I wanted to learn, things I worked on, and occasionally things I completely forgot about.

Somewhere between notes, folders, random text files and project directories, things started getting scattered.

I wanted something different.

Not another notes app.

Not another task manager.

Not another productivity dashboard telling me how productive I wasn't.

I wanted a system that could connect things.

And that's basically where Sōzō started.

## What is Sōzō?

Sōzō (創造) is a Japanese word associated with creation and imagination.

The idea behind the project is simple:

> Thoughts are chaotic. Clarity must be created.

Instead of treating everything as separate notes or tasks, Sōzō treats information as connected events, thoughts and concepts.

Think of it like:

**Git for your thinking.**

You capture something, preserve it, connect it with other things and hopefully understand it better later.

## The initial idea

I wanted a terminal-native system.

Something lightweight, something I could use without opening five different applications.

The initial direction was:

- Capture meaningful actions.
- Store thoughts as Markdown files.
- Maintain a searchable timeline.
- Connect related notes and ideas.
- Eventually identify patterns in the things I do and think about.

Basically, a personal knowledge system that doesn't become another thing I have to maintain.

## What I've built so far

Sōzō has several components.

### 1. Event System

Everything starts with an event.

```bash
sozo add programming "built markdown parser"
sozo log "studied transformers for 2 hours"
```

The idea is to turn everyday actions into structured information.

Over time:

```text
events → timeline → patterns → insight
```

### 2. Vault System

A Markdown-based note system.

```bash
sozo note "AI Council Idea"
```

Notes are stored locally, use YAML metadata and remain compatible with Obsidian.

No proprietary format holding my thoughts hostage.

### 3. Concept Engine

```bash
sozo concept ai
```

This is where things get interesting.

Instead of searching for individual notes, the idea is to bring together related notes, events and ideas into a single concept.

### 4. Brain Search

```bash
sozo brain "vector database"
```

Search through the knowledge stored in the vault.

### 5. Knowledge Graph

```bash
sozo graph
```

A way to visualize relationships between different thoughts and concepts.

It can also export Mermaid graphs.

### 6. AI Assistance

AI is supposed to assist the system, not become the entire system.

Currently, Groq helps with things like:

- Structuring raw notes.
- Parsing natural language.
- Cleaning up messy thoughts.
- Transforming text into readable Markdown.

I don't want the entire project to depend on an AI API.

The actual information and storage should remain mine.

## Under the hood

Sōzō is built around a relatively simple architecture:

```text
CLI
 ↓
Commands
 ↓
Services
 ↓
Repository Layer
 ↓
SQLite
```

Python handles the application logic, SQLite handles event storage, and Markdown handles the vault.

Local-first is an important part of the design.

No cloud dependency is required for the core system.

Your data stays yours.

## What's next?

There are still things I want to experiment with.

Some of the planned systems for Sōzō v2 include:

- Idea Refinery Engine.
- Thought Structuring AI.
- Semantic Search.
- Pattern Detection.
- Idea Evolution Tracking.
- Reflection Layer.

I don't want to rush these just to make the feature list look impressive.

I'd rather build something useful than another project with 50 features that barely work.

## The bigger idea

I think the interesting part isn't storing more information.

It's being able to reconnect things you previously thought about.

An idea from three months ago might become useful today.

Something you learned while working on one project might solve a completely different problem later.

That's the kind of system I want Sōzō to become.

Not something that tells me how to live.

Something that helps me understand what I've been doing, thinking and building.

It's still evolving, and there's plenty left to do.

But that's Sōzō.

---

If you wanna check the repo:

[Sōzō on GitHub](https://github.com/Vicky404-git/SOZO)

More experiments coming.


