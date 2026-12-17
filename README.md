# Elitebuilders

**Commercial construction company website**

[![Live demo](https://img.shields.io/badge/Live_demo-open-2ea44f?style=for-the-badge)](https://zhkaa.github.io/elitebuilders/)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

[![Elitebuilders on desktop](docs/desktop.png)](https://zhkaa.github.io/elitebuilders/)

## About

A one-page site for a fictional construction company: services, projects, reasons to trust, a testimonial and a contact form.
Built from a Figma design without frameworks or a build step.

**Demo:** https://zhkaa.github.io/elitebuilders/

## Features

- Search over the page: finds a service, a project or an answer
- Cards with notched corners made in pure CSS
- Accordion with one open answer at a time
- Sticky header and mobile menu
- Forms with native validation, ready to send JSON to a backend
- Responsive layout from phones to wide monitors
- Respects `prefers-reduced-motion`

## Screenshots

### Mobile

![Mobile version](docs/mobile.png)

<details>
<summary><b>Full page</b></summary>

![Full page](docs/full-page.jpg)

</details>

## Tech

- Semantic HTML5
- CSS custom properties, Grid and Flexbox, BEM naming
- Vanilla JavaScript, one small file per component
- Local fonts: Plus Jakarta Sans, Inter

## Structure

```
elitebuilders/
├── index.html
├── css/
│   ├── main.css        entry point, imports the rest
│   ├── base/           variables, reset, fonts, typography
│   ├── layout/         header, footer, container
│   ├── components/     buttons, cards, forms
│   └── sections/       one file per page section
├── js/components/      one file per interactive component
├── assets/             fonts, icons, images
└── docs/               screenshots for this README
```

## Run locally

```bash
git clone https://github.com/zhkaa/elitebuilders.git
```

Open `index.html` in a browser. Nothing to install.

To make the forms send data, put the address of your backend into `data-endpoint` in `index.html`.
In the demo nothing is sent.

## Credits

Design: “Commercial Construction Website UI Template” by DSCODE, Figma Community.
The company, people and texts on the page are fictional demo content.

The template is free for educational use only. This project is a non-commercial study.
