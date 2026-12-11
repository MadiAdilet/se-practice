# Site scope

Maintain the same content and navigation across all three locale HTML files. Keep page copy in HTML and visual rules in styles.css. Avoid dependencies, tracking, forms, and private data.

Serve this directory with `python3 -m http.server 3000`. From its parent run `python3 tests/check_tsis.py`. Verify the language and work links, keyboard focus, and layout at 320 and 1440 CSS pixels before release.
