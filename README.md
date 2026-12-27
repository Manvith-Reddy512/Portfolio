# Manvith Reddy — Portfolio

A responsive personal portfolio built with HTML, CSS and vanilla JavaScript. Designed for GitHub Pages.

## Publish with GitHub Pages
1. Create a GitHub repository (for example, `manvith-portfolio`).
2. Upload the contents of this folder to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.

The résumé PDF is included in `assets/` and linked from the hero and contact sections. Personal links are configured in `config.js`.

## Update later
- Edit `index.html` to add projects, achievements or experience.
- Edit `config.js` to update public links.
- Replace `assets/Manvith_Reddy_Resume.pdf` when your résumé changes.

No build step or package installation is required.

## Project selection and evidence

The portfolio features Form, building damage assessment, chest X-ray classification, NoiseMap, KLS, friend recommendations, appointment booking and Falling Blocks. Public repository descriptions were reviewed on 27 December 2026. Research reports are private and are not included in the portfolio or linked from the site.

- Building damage metrics use the selected Decoupled DCN + ECA model in Table 6.6: building F1 0.7804, damage macro F1 0.5640 and damage macro IoU 0.4076.
- The chest X-ray report is internally inconsistent: Tables I, II and IV report 0.8340 mean AUROC, while the narrative reports 0.8663. The card displays the tabulated mean AUROC of 0.8340 and mean F1 of 0.4355, using the results tables rather than the conflicting narrative value. Grad-CAM is future work in the report and is not presented as implemented.
- Form is described as a mobile application at the owner's request. Its public repository currently contains the JavaScript/Vite implementation; the project context makes that distinction explicit.
- The friend recommendation project is retained from the supplied portfolio. No matching public repository was found on the profile, so no repository link or performance claims are invented.

## Preview locally

Run `python -m http.server 4173` in this folder and open `http://localhost:4173`. The site also works by opening `index.html` directly. Fonts use Google Fonts with local system fallbacks. The portfolio uses its original dark theme, hero and typography with distinct CSS and inline SVG project artwork. Projects are ordered by relevance to Computer Science & Engineering (AI).

## Publish a release

Push this folder's contents to the root of your portfolio repository, enable GitHub Pages as above, then create a version tag such as `v2.0.0` and a GitHub Release. Keep `assets/` alongside the HTML, CSS and JavaScript. This workspace may belong to a larger parent Git repository, so verify the repository root before staging files; only stage the portfolio files.

## Validation

The original dark theme, hero and typography are restored while retaining distinct project artwork. The AI-first project order and content updates are retained. Chest X-ray headline metrics use Tables II and IV. See the latest browser verification below.

Previous verification: warm design checked in headless Microsoft Edge at 1440, 768, 390 and 320 pixels with no horizontal overflow. All eight project cards rendered in the retained CSE-AI order. Chest X-ray metrics rendered as 0.8340 mean AUROC and 0.4355 mean F1. Mobile navigation and Escape-to-close passed; no JavaScript errors were observed.

Latest verification: original dark background (#080b12), hero and typography restored with distinct project artwork retained. Headless Edge checks passed at 1440, 768, 390 and 320 pixels without horizontal overflow. All eight projects and the tabulated chest X-ray scores remain intact. Mobile navigation and Escape-to-close passed with no JavaScript errors.
