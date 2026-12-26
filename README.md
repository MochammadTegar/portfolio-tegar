# Mochammad Tegar EB · Portfolio

Personal portfolio of **Mochammad Tegar Efendi Bachtiar**, Fullstack Developer & UI/UX Designer based in Sukabumi, Indonesia.

**Live site:** [mochammadtegar.my.id](https://mochammadtegar.my.id)

![Preview of the portfolio](app/opengraph-image.jpg)

## About the project

A single-page portfolio designed and built from scratch: the layout, animations, copy and backend are all my own work. The goal was a clean, monochrome site that feels smooth on both laptop and phone, and lets recruiters reach me in one step.

## Features

- **Bilingual (EN / ID)**: switch language anytime, the choice is remembered on the next visit.
- **Scroll-driven animations**: the hero photo, title and sections react to scrolling, using CSS scroll timelines with a JavaScript fallback for older browsers.
- **Working contact form**: messages are sent through a Next.js API route and delivered by email with [Resend](https://resend.com), with validation and a hidden anti-spam field.
- **Hire Me shortcut**: the navbar button scrolls to the contact form and pre-fills a starter message.
- **Portfolio showcase**: projects with screenshots, a swipeable certificate deck with card flip, and a tech stack section.
- **Custom 404 page**: an animated mountain scene with a small hiker walking across the "0".
- **SEO ready**: metadata, Open Graph image, sitemap, robots.txt, canonical URL and structured data.
- **Accessible and light**: respects "reduce motion", keyboard friendly, images served as WebP. Lighthouse: 100 Performance, 100 Best Practices, 100 SEO.

## Tech stack

| Area | Tools |
|---|---|
| Framework | [Next.js](https://nextjs.org) (App Router), React |
| Styling | CSS Modules, `next/font` (Oswald, Poppins, Syne) |
| Email | Resend API via a Next.js route handler |
| Hosting | Vercel, custom domain |

## Project structure

```
app/
├── api/contact/        # route.js (sends the email), email.js (email template)
├── page.js             # navbar, opening intro, hero
├── About.js            # about section and lanyard card
├── Portfolio.js        # projects, certificates, tech stack
├── Process.js          # "How I work" timeline
├── Contact.js          # contact info and form
├── not-found.js        # custom 404 page (with Pendaki.js)
├── layout.js           # metadata, fonts, structured data
├── sitemap.js, robots.js
public/                 # images, CV, 404 artwork
```

## Running locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

To make the contact form send emails, create a `.env.local` file in the project root:

```
RESEND_API_KEY=your_resend_api_key
CONTACT_TO_EMAIL=the_inbox_that_receives_messages
```

`.env.local` is ignored by Git, so keys never end up in the repository.

## Contact

- Website: [mochammadtegar.my.id](https://mochammadtegar.my.id)
- LinkedIn: [Mochammad Tegar Efendi B](https://www.linkedin.com/in/mochammad-tegar-efendi-b-2590b2217/)
- GitHub: [@MochammadTegar](https://github.com/MochammadTegar)

---

© 2026 Mochammad Tegar Efendi Bachtiar. All rights reserved.