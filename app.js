const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

// Requests are served Monday through Friday, from 09:00 up to (but not
// including) 17:00, using the server's local time.
function workingHoursOnly(req, res, next) {
  const now = new Date();
  const weekday = now.getDay(); // Sunday = 0, Saturday = 6
  const hour = now.getHours();
  const isWeekday = weekday >= 1 && weekday <= 5;
  const isWorkingHour = hour >= 9 && hour < 17;

  if (isWeekday && isWorkingHour) return next();

  return res.status(503).send(renderPage({
    title: 'We’re currently closed',
    active: '',
    content: `
      <section class="message-card">
        <p class="eyebrow">Outside working hours</p>
        <h1>We’ll be back soon.</h1>
        <p>Our website is available Monday to Friday, from 9:00 to 17:00. Please come back during those hours.</p>
      </section>
    `,
  }));
}

app.use(workingHoursOnly);

function renderPage({ title, active, content }) {
  const links = [
    { label: 'Home', href: '/', key: 'home' },
    { label: 'Our Services', href: '/services', key: 'services' },
    { label: 'Contact us', href: '/contact', key: 'contact' },
  ];

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#f5f3ee">
    <title>${title} | Northstar Studio</title>
    <link rel="stylesheet" href="/styles.css">
  </head>
  <body>
    <header class="site-header">
      <a class="brand" href="/" aria-label="Northstar Studio home"><span class="brand-mark">✳</span> Northstar <span>Studio</span></a>
      <nav aria-label="Main navigation">
        ${links.map(({ label, href, key }) => `<a href="${href}"${active === key ? ' aria-current="page"' : ''}>${label}</a>`).join('\n        ')}
      </nav>
    </header>
    <main>${content}</main>
    <footer><span>Thoughtful work, made together.</span><span>© ${new Date().getFullYear()} Northstar Studio</span></footer>
  </body>
</html>`;
}

app.get('/', (req, res) => {
  res.send(renderPage({
    title: 'Home',
    active: 'home',
    content: `
      <section class="hero">
        <div class="hero-copy">
          <p class="eyebrow">Independent creative studio</p>
          <h1>Good ideas deserve <em>great design.</em></h1>
          <p class="intro">We help thoughtful businesses turn ambitious ideas into clear, confident digital experiences.</p>
          <a class="button" href="/services">Explore our services <span aria-hidden="true">↗</span></a>
        </div>
        <div class="hero-art" aria-label="Abstract colorful geometric artwork" role="img">
          <span class="sun"></span><span class="arch"></span><span class="orb"></span><span class="art-label">Make space<br>for possibility.</span>
        </div>
      </section>
      <section class="note"><span class="note-number">01</span><p>Small team, big-picture thinking. We bring strategy, design, and technology together to make the next step feel simple.</p></section>
    `,
  }));
});

app.get('/services', (req, res) => {
  res.send(renderPage({
    title: 'Our Services',
    active: 'services',
    content: `
      <section class="page-heading"><p class="eyebrow">What we do</p><h1>From first thought<br>to <em>finished thing.</em></h1><p class="intro">A clear path from the question you’re asking to the experience your customers remember.</p></section>
      <section class="service-grid">
        <article class="service-card"><span class="card-index">01 / Strategy</span><h2>Find your focus.</h2><p>Brand discovery, research, and positioning that give your next move a strong foundation.</p></article>
        <article class="service-card"><span class="card-index">02 / Design</span><h2>Make it matter.</h2><p>Distinctive visual identities and useful digital experiences, shaped around real people.</p></article>
        <article class="service-card"><span class="card-index">03 / Build</span><h2>Bring it to life.</h2><p>Fast, accessible websites crafted with care and ready to grow alongside your business.</p></article>
      </section>
    `,
  }));
});

app.get('/contact', (req, res) => {
  res.send(renderPage({
    title: 'Contact us',
    active: 'contact',
    content: `
      <section class="contact-layout">
        <div><p class="eyebrow">Start a conversation</p><h1>Tell us what<br>you’re <em>imagining.</em></h1><p class="intro">Have a project in mind, or just want to say hello? We’d love to hear from you.</p></div>
        <div class="contact-card"><span class="contact-icon">↗</span><p class="card-index">Good things start with a note</p><h2>Let’s talk.</h2><a class="email-link" href="mailto:hello@northstar.studio">hello@northstar.studio</a><p class="contact-detail">We usually reply within two working days.</p></div>
      </section>
    `,
  }));
});

app.use((req, res) => {
  res.status(404).send(renderPage({
    title: 'Page not found',
    active: '',
    content: '<section class="message-card"><p class="eyebrow">404</p><h1>This page wandered off.</h1><p>Try the navigation above to find your way back.</p></section>',
  }));
});

app.listen(PORT, () => console.log(`Northstar Studio is listening on port ${PORT}`));
