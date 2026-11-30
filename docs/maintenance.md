# Maintain the website

## Edit content

- Help sections live in `src/content/help/<lang>/`. Keep each section's `anchor` stable.
- Legal pages live in `src/content/legal/<lang>/`. English is the binding version. Keep
  `/privacy` and `/terms` stable because the app and stores link to them.
- Interface and page text live in `src/i18n/`. Use "speed math game" in English,
  "juego de cálculo contrarreloj" in Spanish, "Rechenspiel auf Zeit" in German,
  and "スピード計算ゲーム" in Japanese.

When you edit a legal page, set `lastUpdated` to the date of the change. If the feedback form
changes how it handles data, update the Privacy policy. The form in
`src/components/FeedbackForm.astro` uses Web3Forms and offers an email fallback. The browser sends the public Web3Forms key from
`src/config/site.ts`. Tests set `PUBLIC_WEB3FORMS_KEY` to a dummy value.

The homepage's Free and Full section uses `SHOW_PRICING` in `src/config/site.ts`. Before you
enable it, compare the homepage, Help page, and Privacy policy with the purchase options in the app.

## Update a store listing

1. Set the store's URL in `src/config/stores.ts`. A store with a `null` URL shows "Coming soon."
2. For the App Store, set `APP_STORE_ID` to the listing ID. The Smart App Banner uses this ID.
3. Update the store badge expectations in the tests.
4. Run the [repository checks](../README.md#checks).

## Update the app screenshots

The site uses images in `src/assets/app-screens/<lang>/<theme>/`. Keep the existing filenames
when you replace an image. English has light and dark sets. Spanish, German, and Japanese have
light sets.

1. Use the iPhone 17 simulator. In the app's **Store screenshots** menu, select **Load demo data**
   and enable **Fixed seed**.
2. Capture the screens at 1206 × 2622 pixels.
3. Create `tmp/shots.txt` with one `<lang> <theme> <screen> <path>` row per image. Use paths without spaces.
4. Run the command below to crop the status bar and resize the images to 900 pixels wide.
   If the captures include the Expo dev-menu button, omit `NO_DEV_BUTTON=1` to remove the button.

   ```sh
   NO_DEV_BUTTON=1 node scripts/process-app-screens.mjs tmp/shots.txt src/assets/app-screens
   ```

5. Check the images on the homepage and Help page.

## Update the design tokens

The app's theme supplies the generated files in `src/styles/vars/`. Pass the path to your local
app checkout to the sync script.

```sh
bun scripts/sync-tokens.ts ../memath
```

Review the changes and check both themes. Edit site-only tokens in `src/styles/global.css`.
See [AGENTS.md](../AGENTS.md#css-modules) for the CSS Modules rules.
