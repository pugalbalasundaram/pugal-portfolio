<div align="center">

<img src="assets/banner.svg" alt="Pugal B — AI/ML Engineer Portfolio" width="100%"/>

# Pugal B — AI/ML Engineer Portfolio

Formal portfolio of **Pugal B**, AI/ML Engineer and Python Developer.

**Live:** https://pugal-portfolio-two.vercel.app/

</div>

![Portfolio laptop view](https://api.microlink.io?url=https%3A%2F%2Fpugal-portfolio-two.vercel.app&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1280&viewport.height=800)

## About

Projects include PulseGrid, FORGE, DataOdda, HeisenParse, FormGenPro and DWIE, spanning LLMs, RAG, multi-agent systems, computer vision and Python development. Languages: Tamil, English and Hindi.

## Architecture

```mermaid
flowchart LR
  Visitor --> StaticSite[Static portfolio<br/>index.html · style.css · app.js]
  StaticSite --> Sections[About · Education · Skills<br/>Projects · Beyond Technology · Contact]
  StaticSite --> Links[GitHub · LinkedIn · Gmail]
  GitHub[GitHub repository] --> Vercel[Vercel deployment]
  Vercel --> StaticSite
```

## Run locally

Open `index.html` in a browser, or serve the folder with any static file server.

## Deploy

Push to GitHub; Vercel deploys the static site automatically.
