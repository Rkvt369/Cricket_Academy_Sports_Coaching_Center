# Developer & Integration Documentation

This document explains the technical architecture, dynamic javascript routing, form submission API targets, and SEO schemas for the Cricket Academy template.

---

## 🛠️ Tech Stack & Dependencies

The template operates entirely on client-side vanilla resources:
1. **Bootstrap 5.3.2 (CSS/JS)**: Grid grid layout, responsive grids, flex wrappers, and utility spacers. Overridden via CSS custom variables.
2. **Bootstrap Icons 1.11.2**: Crisp vector icons imported from jsDelivr CDN.
3. **Google Fonts**: Space Grotesk (Headings) and Inter (Body text) linked in stylesheets.
4. **Chart.js 4.4.x**: Used to render performance gauges. Loaded via CDN on dashboard pages.

---

## 💾 Mock Data & REST API Migration

The student dashboard pages populate their interface stats dynamically from the state defined in `assets/js/mock-data.js`.

### Extending fields:
If you need to add new data parameters (e.g., batting average history), add the key inside `ACADEMY_MOCK_DATA` in [mock-data.js](file:///c:/Users/prasa/OneDrive/Desktop/SF/August%20website%202026/Cricket_Academy_Sports_Coaching_Center/assets/js/mock-data.js):
```javascript
const ACADEMY_MOCK_DATA = {
  studentProfile: {
    id: "STU-2026-894",
    name: "Arjun Kumar",
    // Add custom parameters here
    battingAverage: "42.5"
  }
}
```

### Migrating to a live Back-End:
To hook the template to a Node.js, Django, or Firebase API, replace the `window.ACADEMY_MOCK_DATA` assignment with an asynchronous `fetch()` query.
Example adjustment in [dashboard.js](file:///c:/Users/prasa/OneDrive/Desktop/SF/August%20website%202026/Cricket_Academy_Sports_Coaching_Center/assets/js/dashboard.js):
```javascript
async function loadUserData() {
  try {
    const response = await fetch('/api/student/profile');
    const data = await response.json();
    populateStudentData(data);
    initDashboardCharts(data);
  } catch (error) {
    console.error("Failed to load user profile:", error);
  }
}
```

---

## ✉️ Form Integrations (Formspree / Netlify Forms)

All form targets (contact pages, selections trials, news letter signups) contain classes designed for instant server integration.

### Formspree setup:
Replace the `<form>` opening tag on [contact.html](file:///c:/Users/prasa/OneDrive/Desktop/SF/August%20website%202026/Cricket_Academy_Sports_Coaching_Center/pages/contact.html):
```html
<!-- From LTR: -->
<form action="https://formspree.io/f/your_form_id" method="POST">
```

### Netlify Forms setup:
For automatic handling on Netlify hosting:
```html
<form name="contact-enquiry" method="POST" data-netlify="true">
```

---

## 🔍 Search Engine Optimization (SEO) & Metadata

Each HTML page includes Google-optimized title titles, descriptive summaries, and Open Graph card setups:

```html
<!-- Page Title -->
<title>Coaching Programs — Elite Cricket Academy</title>
<!-- Meta Description -->
<meta name="description" content="Elevate your cricket game with premium, performance-driven coaching...">
<!-- Facebook / LinkedIn OG -->
<meta property="og:title" content="Elite Cricket Academy & Sports Coaching Center">
```

For professional local search ranking, add a **JSON-LD Schema** tag inside the `<head>` of [index.html](file:///c:/Users/prasa/OneDrive/Desktop/SF/August%20website%202026/Cricket_Academy_Sports_Coaching_Center/pages/index.html):
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  "name": "Elite Cricket Academy & Sports Coaching Center",
  "image": "https://admissions.elitecricket.com/assets/images/logo.png",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Elite Sports Hub, Sector 23",
    "addressLocality": "Dwarka, New Delhi",
    "postalCode": "110077",
    "addressCountry": "IN"
  },
  "telephone": "+919876543210"
}
</script>
```

---

## ♿ Accessibility Compliance (WCAG 2.1 AA)

To retain template accessibility:
* Always ensure your custom images contain descriptive alt strings: `<img src="..." alt="Coach Rahul instructing bat alignment">`.
* Ensure contrast colors on buttons remain sharp. Avoid light-grey text on warm white backgrounds.
* Keep standard HTML `<label>` elements connected to input tags via the `for` and `id` links to assist screen readers.
