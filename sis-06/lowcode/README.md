# Rehearsal Room Quote (Node-RED)

Free self-hosted Node-RED. The flow uses palette nodes and declarative JSONata expressions. It requires no account, hosted plan, custom Function nodes, or extra palette packages.

Run from `sis-06/` with Node.js 22 or later. Install the runtime separately and copy the export to a writable working directory so editor changes stay out of the checkout.

```sh
runtime_dir="$(mktemp -d)"
npm install --prefix "$runtime_dir" "node-red@5.0.10"
mkdir "$runtime_dir/flow"
cp lowcode/flows.json "$runtime_dir/flow/"
"$runtime_dir/node_modules/.bin/node-red" -u "$runtime_dir/flow" -s "$PWD/lowcode/settings.js"
```

Visit the editor at `http://127.0.0.1:1880/` to inspect the loaded flow. To import into a clean editor, use **Menu → Import**, select `flows.json`, and deploy once. Avoid importing twice because the two copies would register the same HTTP route.

In another terminal:

```sh
curl -i 'http://127.0.0.1:1880/quote?room=studio&hours=3'
python -B tests/run_cases.py http://127.0.0.1:1880
```

The default editor has no sign-in and is bound to loopback. Keep it local. Hall has no record in the flow's rate map, which exercises the missing-rate branch without a mock.
