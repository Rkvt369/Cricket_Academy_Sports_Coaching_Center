# Elite Cricket Academy & Sports Coaching Center — Premium HTML Template

Welcome to the **Elite Cricket Academy & Sports Coaching Center** premium website template. This is a next-generation, visually spectacular, commercial-grade website template designed for cricket schools, athletic coaching centers, sports clubs, and youth training programs.

Designed with a **minimalist luxury sports aesthetic** (inspired by brands like Nike and Apple), it combines striking typography, cinematic layout, custom progress animations, and interactive dashboards to build an elite sports brand impression.

---

## 🌟 Key Features

* **Complete Dual-Theme System**: Premium light and dark mode toggles with persistent localStorage state.
* **Full RTL Compatibility**: Built-in support for right-to-left languages (e.g., Arabic, Hebrew) via logical CSS properties and dynamic stylesheet linkage.
* **Student Dashboard Suite**: Real-time performance metrics tracking, weekly schedule filters, attendance line graphs, skill radar charts, and coach feedback logs.
* **Coach/Admin Dashboard Preview**: Roster checking, new admissions enquiries logs, and quick trial scheduling.
* **Dynamic Details Templates**: Query parameters parse on programs and coaches profiles to load custom details on a single HTML layout page.
* **Vanilla Architecture**: Built with semantic HTML5, CSS3 logical variables, Bootstrap 5.3 utilities, and ES6+ Vanilla JavaScript. Zero bloated JS frameworks.
* **Fully Responsive**: Zero layout clipping, tested across phone viewports (320px) up to ultra-wide desktop monitors (1920px).

---

## 📁 Directory Structure

```text
Cricket_Academy_Sports_Coaching_Center/
│
├── assets/
│   ├── css/
│   │   ├── style.css         # Main design tokens, typography, LTR layouts
│   │   ├── dark-mode.css     # Redefined variables for dark theme contrast
│   │   └── rtl.css           # Direction flips, icon rotates, sidebar alignments
│   │
│   └── js/
│       ├── main.js           # Navigation scroll animations, Form validations, Mode triggers
│       ├── dashboard.js      # Sidebar toggling, schedule filters, Chart.js integrations
│       └── mock-data.js      # Database representation for Arjun Kumar (U-15)
│
├── pages/
│   ├── index.html            # Cinematic Homepage (Hero, Stats, Stepper, contact)
│   ├── about.html            # Values, philosophy, detailed methodology
│   ├── programs.html         # Coaching program stream catalog with age filter
│   ├── program-details.html  # Dynamic program detail (loads junior, youth, advanced, elite data)
│   ├── coaches.html          # Coaches roster grid
│   ├── coach-details.html    # Dynamic coach details (career history, assigned classes)
│   ├── academy.html          # Masonry gallery and facility specifications
│   ├── matches.html          # Selection trials board & trial registration form
│   ├── contact.html          # Contact details, opening hours, stylized pitch map mockup
│   ├── login.html            # Simulated login interface (redirects to dashboard)
│   ├── register.html         # Simulated registration interface (redirects to login)
│   ├── dashboard.html        # Student Dashboard Welcome overview with radar chart
│   ├── schedule.html         # Batch Weekly Schedule calendar cards
│   ├── attendance.html       # Monthly attendance line chart and logs
│   ├── progress.html         # Player skill progression metrics
│   ├── feedback.html         # Coach comments and session ratings timeline
│   ├── matches-dashboard.html# Registered selection trials and match statistics
│   ├── profile.html          # Player roster bio (styles, bat styles, playing role)
│   ├── settings.html         # Account form configurations (saves in mock-data)
│   ├── 404.html              # Custom page not found error
│   └── coming-soon.html      # countdown timer & form submission success view
│
├── documentation/
│   └── README.md             # Developer template documentation
└── README.md                 # Project README
```

---

## 🛠️ How to Customize

### 1. Colors & Branding
Open [style.css](file:///c:/Users/prasa/OneDrive/Desktop/SF/August%20website%202026/Cricket_Academy_Sports_Coaching_Center/assets/css/style.css) and customize the root variables:
```css
:root {
  --primary-color: #0c4a34;    /* Your custom dark green / brand primary */
  --accent-color: #10b981;     /* Active tags / CTA accent green */
  --font-heading: 'Space Grotesk', sans-serif;
  --font-body: 'Inter', sans-serif;
}
```

### 2. Mock Session Login
To bypass simulated login validation, you can navigate directly to the dashboard pages, or use any username/password in [login.html](file:///c:/Users/prasa/OneDrive/Desktop/SF/August%20website%202026/Cricket_Academy_Sports_Coaching_Center/pages/login.html). Click **Preview Admin Dashboard** on the login screen to access the staff portal.

---

## 📈 Technical Specifications

* **WCAG 2.1 AA Compliant**: Proper heading hierarchy (single H1 per page), semantic elements (`<nav>`, `<main>`, `<aside>`, `<footer>`), keyboard navigation support, and clear visible focus rings.
* **Optimized Metrics**: Built-in support for lazy loading images (`loading="lazy"`), WebP graphic formats, responsive CDNs, and minimal DOM layout shifts.
* **Form Action Ready**: Contact forms contain clean client-side class validation (`.needs-validation-premium`), compatible with Formspree and Netlify forms.
