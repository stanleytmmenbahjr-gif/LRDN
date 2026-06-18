# LRDN 2.0 FRONTEND MASTER PLAN

## Project Objective

Build a premium research institution website for Liberia Research & Development Networks (LRDN).

The website must look and feel like a global research and development organization.

The website must not resemble a WordPress website.

The website should communicate:

- Credibility
- Research Excellence
- Innovation
- Professionalism
- Development Impact

Reference Organizations:

- World Bank
- UNDP
- Brookings Institution
- Deloitte
- PwC
- UNICEF

---

# Technology Stack

Framework:
- Next.js 15

Language:
- TypeScript

Styling:
- Tailwind CSS

UI Components:
- ShadCN UI

Animation:
- Framer Motion

Icons:
- Lucide React

Fonts:
- Inter
- Poppins

Deployment:
- Vercel

---

# Development Principles

Always:

- Write production-quality code
- Use reusable components
- Follow strict TypeScript
- Use clean architecture
- Optimize performance
- Follow accessibility standards
- Follow SEO best practices

Never:

- Create duplicate components
- Create unnecessary files
- Use inline styles
- Use large monolithic pages
- Ignore responsive design

---

# Folder Structure

src/

app/

components/
layout/
sections/
cards/
shared/
animations/

data/

constants/

hooks/

lib/

types/

styles/

public/

images/
hero/
services/
team/
research/
projects/
gallery/
partners/
news/

documents/

---

# Website Pages

Home

About

Services

Research

Projects

Publications

News

Gallery

Partners

Careers

Contact

404

---

# Homepage Structure

1 Hero

2 Statistics

3 About LRDN

4 Core Services

5 Research Areas

6 Featured Projects

7 Publications

8 Latest News

9 Partners

10 Team

11 Testimonials

12 Contact CTA

13 Footer

---

# Hero Section

Height:
100vh

Features:

- Video background
- Animated overlay
- Floating statistics
- Animated typography
- Scroll indicator

Headline:

Advancing Research, Development and Innovation in Liberia

Subheadline:

Delivering evidence-based solutions through research, capacity building and consultancy services.

Buttons:

Explore Services
View Research

Animations:

- Fade Up
- Stagger Text
- Background Zoom

---

# Statistics Section

Animated Counters

Data:

50+
Happy Clients

200+
Research Project Proposals

190+
Capacity Building Seminars

Use CountUp animation.

---

# About Section

Layout:

Two-column

Left:

Institution Image

Right:

Mission
Vision
Core Values

Add subtle scroll animations.

---

# Services Section

Display six premium cards.

Research & Development

Capacity Building

Consultancy Services

Research Methods

Ethical Leadership

Institutional Partnerships

Each card must include:

- Icon
- Title
- Description
- Hover Effect

Use glassmorphism and modern shadows.

---

# Research Areas

Create interactive cards.

Education

Health

Agriculture

Technology

Gender

Governance

Youth Development

Economic Development

Environment

Innovation

Hover effects:

- Scale
- Glow
- Animated border

---

# Featured Projects

Project cards should contain:

- Image
- Title
- Summary
- Category
- Read More

Grid Layout

Responsive

---

# Publications

Design:

Research Journal Style

Include:

- Cover
- Category
- Publication Date
- Download Button

---

# News Section

Card Design:

- Featured Image
- Date
- Category
- Excerpt

Include:

- Featured Article
- Latest Articles

---

# Team Section

Premium profile cards.

Include:

- Photo
- Name
- Position
- Bio
- Social Links

Add hover animation.

Current leadership includes executive and deputy directors shown on LRDN's website. :contentReference[oaicite:1]{index=1}

---

# Partners Section

Logo carousel.

Infinite animation.

Pause on hover.

---

# Gallery

Masonry Layout

Features:

- Lightbox
- Category Filters
- Smooth Transitions

---

# Contact Section

Include:

- Address
- Phone
- Email
- Contact Form UI

Use information from LRDN website. :contentReference[oaicite:2]{index=2}

---

# Footer

Sections:

About

Quick Links

Services

Contact

Newsletter

Social Media

---

# Design System

Primary:
#003366

Secondary:
#0056B3

Accent:
#0EA5E9

Background:
#FFFFFF

Dark:
#111827

Muted:
#6B7280

Border:
#E5E7EB

---

# Animations

Use Framer Motion extensively.

Required:

Fade Up

Fade Left

Fade Right

Scale In

Parallax

Text Reveal

Counter Animation

Hover Lift

Stagger Children

Page Transitions

---

# SEO

Generate:

Metadata

Open Graph

Twitter Cards

Structured Data

robots.txt

sitemap.xml

---

# Performance Goals

Lighthouse:

95+

Accessibility:

95+

Best Practices:

95+

SEO:

95+

---

# Image Handling

Use Next/Image.

Implement:

- Blur placeholders
- Lazy loading
- Responsive sizing
- Image optimization

---

# Coding Rules

Components max 200 lines.

Create reusable sections.

Separate:

UI
Data
Animation Logic

Keep imports organized.

Follow naming convention:

PascalCase Components

camelCase Functions

kebab-case folders

Generate scalable maintainable code only.
