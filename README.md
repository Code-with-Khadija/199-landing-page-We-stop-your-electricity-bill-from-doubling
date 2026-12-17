# 199: We stop your electricity bill from doubling

An innovation pitch landing page for **Innovation & Entrepreneurship, Assignment 1**.

**Made by**
- Khadija Ijaz (S2023376020)
- Noor e Maryam (S2023376010)


- **Live site:** https://code-with-khadija.github.io/199-landing-page-We-stop-your-electricity-bill-from-doubling/
- **Demo video (2 min):** https://drive.google.com/drive/folders/1qOg9yaCHM590ZKfuCyIKjFhWo5_yxwRA?usp=sharing

## The problem

In Pakistan, homes that use 200 units or less a month get a cheaper "protected" electricity rate. Using 201 units even once removes that rate for that month and the six months after it. For a typical small home, that one unit can cost about Rs 29,800.

## The idea

199 is a WhatsApp assistant. A family sends a photo of their meter every week, and 199 predicts where the month will end and warns them before they cross 200 units, with simple tips on what to switch off.

## What's on the page

| Requirement | Where to find it |
|---|---|
| Startup name, one-line promise, call-to-action | Hero section, with an interactive meter and bill estimator |
| Three How? Why? What? questions | "Three questions that led to 199" |
| Idea, Implementation, Impact (3-I model) | "Idea, implementation, impact". Measurable impact: 8 in 10 users finish the month at 200 units or less |
| Tabbed selector for the four innovation types | "What kind of innovation is 199?" Placed under **Architectural**, with the reason |
| Founder profile and role | "We're acting as entrepreneurs", compared with intrapreneur and manager |
| Diagram of how the business earns money | "How 199 earns money": subscription plus shop commission, with unit economics |
| Validated waitlist form | "Be one of our first 200 homes" |

## Built with

- HTML, CSS and JavaScript only. No frameworks, no build step, no backend.
- Responsive from 320px phones to large laptop screens.
- Keyboard-accessible tabs and form, and support for reduced motion.
- Fonts are included as `.woff2` files: Big Shoulders Display, Public Sans and DSEG7 (all under the SIL Open Font License).

## Run it

Download or clone the folder and double-click `index.html`.

## Put it online with GitHub Pages

1. Create a new public repository on GitHub.
2. Upload everything in this folder, keeping `index.html` at the top level.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then click **Save**.
5. Wait a minute or two. Your link will be `https://YOUR-USERNAME.github.io/REPO-NAME/`.

## Project structure

```
├── index.html   page content
├── style.css    design and responsive layout
├── script.js    bill estimator, tabs, form validation
├── *.woff2    fonts
└── README.md
```

## How the bill estimate works

The slider uses December 2026 residential rates for a LESCO home with a 1 kW load.

- **200 units or less (protected):** first 100 units at Rs 10.54, the rest at Rs 13.01.
- **201 to 300 units (unprotected):** every unit at Rs 33.10.
- Then it adds the fixed charge, fuel adjustment (Rs 2.86/unit), quarterly adjustment (Rs 1.1948/unit), 1.5% electricity duty and 18% GST.

The Rs 29,800 figure is the extra cost of one 201-unit month plus the following six months at 200 units on the unprotected rate. Actual bills will vary. All rates are in the `TARIFF` object at the top of `script.js`.

## Notes

- There is no backend. Waitlist entries are validated and saved in the visitor's browser (`localStorage`) and are not sent anywhere.
- Business numbers (price, running costs, commission, the 8-in-10 target) are projections for this pitch.

## Sources

- [PowerPost: Pakistan electricity tariffs, December 2026](https://www.powerpost.pk/tariffs)
- [Oraan: Electricity bill calculator](https://www.oraan.com/blog/electricity-bill-calculator)
- [Ministry of Energy figures on 8.8 million consumers, reported 15 December 2026](https://thepakistanconnect.com/electricity-consumers-using-200-units/)
