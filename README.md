<div align="center">

<img src=".github/readme/banner.svg" alt="Iruobe Akpatason: portfolio site for machine learning, data and cloud work" width="100%" />

<br />
<br />

<img src="https://img.shields.io/badge/React%2019-18181b?style=for-the-badge&logo=react&logoColor=fafafa" alt="React 19" />
<img src="https://img.shields.io/badge/JavaScript-18181b?style=for-the-badge&logo=javascript&logoColor=fafafa" alt="JavaScript" />
<img src="https://img.shields.io/badge/CSS-18181b?style=for-the-badge&logo=css&logoColor=fafafa" alt="CSS" />
<img src="https://img.shields.io/badge/Vercel-18181b?style=for-the-badge&logo=vercel&logoColor=fafafa" alt="Vercel" />

<br />
<br />

<a href="https://www.iruobeakpatason.com"><b>Visit the site</b></a>
&nbsp;&nbsp;·&nbsp;&nbsp;
<a href="https://www.linkedin.com/in/iruobe-a-816591b1"><b>LinkedIn</b></a>
&nbsp;&nbsp;·&nbsp;&nbsp;
<a href="mailto:iruobe20@gmail.com"><b>Email me</b></a>

</div>

<br />

## What this is

This is the code behind [iruobeakpatason.com](https://www.iruobeakpatason.com), my personal site. I'm an MEng student at the University of Calgary working across machine learning, large scale data processing and cloud backends, and this is where I keep my projects, experience and a way to get in touch.

I kept it small on purpose. It's a plain React app with no UI library and no router package, it has a light and a dark theme, and every word on it lives in one file, so updating it takes minutes.

<br />

## What's on the site

<table>
  <tr>
    <td width="30%"><b>Home</b></td>
    <td>A short intro, my skills grouped by area, and three featured projects.</td>
  </tr>
  <tr>
    <td><b>About</b></td>
    <td>Background, work experience, education, the SPE Calgary Data Science Mentorship Program and skills.</td>
  </tr>
  <tr>
    <td><b>Projects</b></td>
    <td>Every project, filterable by area. Team projects say which part was mine.</td>
  </tr>
  <tr>
    <td><b>Contact</b></td>
    <td>Email, LinkedIn and GitHub, plus a form that opens your email app with the message already written.</td>
  </tr>
  <tr>
    <td><b>Plant IT privacy policy</b></td>
    <td>Lives at <code>/plant-it</code>, because the Plant IT listing on Google Play links to it.</td>
  </tr>
</table>

<br />

## How it fits together

```mermaid
%%{init: {'theme':'neutral'}}%%
flowchart LR
    Data["src/data.js<br/>all the text"] --> Pages["src/App.js<br/>Home, About, Projects, Contact"]
    Layout["src/Layout.js<br/>navbar, footer, routing"] --> Pages
    Pages --> Build["npm run build"]
    Build --> Vercel["Vercel"]
    Vercel --> Site(["iruobeakpatason.com"])
```

Pushing to <code>main</code> is all it takes to publish. Vercel picks up the commit, builds it and puts it live within a minute or two.

<br />

## Updating the content

You almost never need to touch the components. Open `src/data.js` and edit:

<table>
  <tr><td width="30%"><code>PROFILE</code></td><td>Name, tagline, bio, location and contact links</td></tr>
  <tr><td><code>SKILLS</code></td><td>The four skill groups and what is in each one</td></tr>
  <tr><td><code>EXPERIENCE</code></td><td>Jobs and placements, newest first</td></tr>
  <tr><td><code>EDUCATION</code> and <code>PROGRAMS</code></td><td>Degrees and the mentorship program</td></tr>
  <tr><td><code>PROJECTS</code></td><td>Project cards. Set <code>featured: true</code> to show one on the home page, and leave a link out to hide its button.</td></tr>
</table>

To show a photo in the hero, add `headshot.jpg` to `public/` and set `headshot: '/headshot.jpg'` in `PROFILE`.

<br />

## Running it yourself

<details>
<summary><b>Run it locally</b></summary>
<br />

You need Node.js 18 or newer.

```bash
git clone https://github.com/Iruobe/Resume.git
cd Resume
npm install
npm start
```

The site opens at http://localhost:3000 and reloads as you save.

</details>

<details>
<summary><b>Test and build</b></summary>
<br />

```bash
npm test
npm run build
```

To preview the production build exactly as Vercel will serve it:

```bash
npx serve -s build
```

</details>

<br />

## Project layout

```text
public/
  index.html      title, fonts and the theme setup that runs before the page draws
src/
  data.js         every piece of text on the site
  App.js          the pages
  Layout.js       navbar, footer, theme toggle and the small router
  Icons.js        the icon set
  App.css         the design, with light and dark themes
  PlantItScreen.js  the Plant IT privacy policy
```

<br />

<div align="center">
<sub>Designed and built by <a href="https://www.iruobeakpatason.com">Iruobe Akpatason</a>. Layout inspired by <a href="https://bjornmelin.io">Bjorn Melin's portfolio</a>.</sub>
</div>
