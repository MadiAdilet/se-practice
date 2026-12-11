# Room A-101 in Node-RED

Free self-hosted Node-RED 4.1.18 on Node 24. Run from week-12 in a POSIX shell.

```sh
runtime=$(mktemp -d)
npm install --prefix "$runtime" node-red@4.1.18
"$runtime/node_modules/.bin/node-red" -s "$PWD/lowcode/settings.cjs" -u "$runtime/user" -p 1892 "$PWD/lowcode/flows.json"
```

Open /room on 127.0.0.1 port 1892. The editor is disabled for the demo. To inspect visually, import flows.json into a private local Node-RED editor. The HTTP input feeds Change nodes and a first-match Switch. Six outputs converge on one Mustache template and HTTP response. No external services or accounts are needed.

With Vite also on localhost port 5182, Python Playwright and system Chromium installed, run `python3 tests/browser_cases.py` from week-12. This refreshes desktop and narrow screenshots. Test only fictional inputs since GET parameters appear in history.
