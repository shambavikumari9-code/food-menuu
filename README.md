# FreshBite Food Menu

A beginner-friendly, responsive food menu website made with plain HTML, CSS, and JavaScript. No framework, package installation, or build step is required.

## Files

- `index.html` — page structure
- `style.css` — layout and responsive design
- `script.js` — menu data, search, and category filters

## Run on your computer

1. Download and extract this project.
2. Open the `food-menu-project` folder.
3. Double-click `index.html` to open it in your browser.

You can also open the folder in Visual Studio Code and use the Live Server extension.

## Change menu items

Open `script.js` and edit the `menuItems` array. Each item has:
- `name`
- `category` (Breakfast, Lunch, Dinner, or Drinks)
- `price`
- `description`
- `emoji`

Use plain text in the fields. Prices are displayed in Indian rupees (₹).

## Publish using GitHub Pages

1. Sign in to GitHub and create a new **public** repository, for example `food-menu`.
2. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the repository's root (not inside another nested folder).
3. Open the repository's **Settings**.
4. Select **Pages** from the left menu.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch **main** and folder **/(root)**, then save.
7. Wait for GitHub Pages to publish. The site address will appear in the Pages section.

## Troubleshooting

- If the page has no styling, check that the file is named exactly `style.css` and the link in `index.html` is `href="style.css"`.
- If menu items do not appear, check that `script.js` is in the same folder and named exactly that; the script tag uses `defer`.
- Keep all four project files in the repository root.
- GitHub Pages is case-sensitive: `Index.html` is not the same as `index.html`.
- The Google Fonts import is optional. The site still works with system fonts if internet access is unavailable.
