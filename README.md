<a href="https://abbadontrd.github.io/IT-FF/"><img src=".github/assets/banner.webp" alt="IT-Frauenfeld, a website for a local IT support business" width="100%"></a>

<p align="center">
  <a href="https://abbadontrd.github.io/IT-FF/"><b>Website</b></a> &nbsp;·&nbsp;
  <a href="#screenshots">Screenshots</a> &nbsp;·&nbsp;
  <a href="#run-it-locally">Run it locally</a>
</p>

<br>

IT-Frauenfeld was an experimental side project: a website for a small IT support business in Frauenfeld and the surrounding area. It explains the services, shows the team, runs a blog and lets people book an appointment online.

The business never launched and this repository is archived. The website is still online on GitHub Pages, so the work stays visible. A second version for private customers lives in a separate private repository.

<br>

## Screenshots

<img src=".github/assets/screens.webp" alt="IT-Frauenfeld home page on a desktop browser and on a phone" width="100%">

<br>

## What is inside

| Page | What it does |
| --- | --- |
| Home | Hero, the main services and a call to book help |
| Services | Network problems, PC builds, software support and remote help |
| Blog | Posts loaded from a headless Ghost CMS, with a detail page per post |
| Team | The people behind the service |
| Booking | Appointment booking through an embedded meetergo calendar |
| Privacy, Terms | Swiss data protection notice and terms of use, plus a cookie consent banner |

<br>

## Built with

<table>
  <tr><td><sub>FRAMEWORK</sub></td><td>React 18, TypeScript, Vite</td></tr>
  <tr><td><sub>UI</sub></td><td>Tailwind CSS, shadcn/ui</td></tr>
  <tr><td><sub>CONTENT</sub></td><td>Ghost Content API for the blog</td></tr>
  <tr><td><sub>BOOKING</sub></td><td>meetergo embed</td></tr>
  <tr><td><sub>HOSTING</sub></td><td>GitHub Pages, deployed by GitHub Actions on every push to <code>main</code></td></tr>
</table>

<br>

## Run it locally

```bash
git clone https://github.com/AbbadonTRD/IT-FF.git
cd IT-FF
npm ci
npm run dev
```

Then open `http://localhost:8080`.

<br>

<sub>Designed and built by <a href="https://github.com/AbbadonTRD">Tiago Cevallos</a> in Switzerland.</sub>
