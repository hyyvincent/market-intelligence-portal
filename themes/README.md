# Homepage Themes

- Normal snapshot: ../index-normal.html (before seasonal release).
- New Year snapshot: ../index-new-year-2027-preview.html.
- Active homepage: ../index.html.
- Seasonal palette: ruby red header, pale gold ribbon and two simple fireworks, pearl/champagne cards.
- Scope: homepage only. Preserve dashboard links and all subpages.
- No automatic expiry is configured. Switch back when the user requests it.

## Switch using the latest homepage content

Run from the repository root:

```sh
python3 scripts/switch_homepage_theme.py normal
python3 scripts/switch_homepage_theme.py new-year-2027
```

The switch removes/adds only the saved seasonal layer. It preserves current module content and links.
Do not overwrite index.html with an old full-page snapshot after module updates.
Review and validate before committing and publishing index.html.
Normal restores the original GRAMMER China Marketing branding; seasonal uses JIFENG GRAMMER MARKETING.
These are visual editions, not separate data versions.
