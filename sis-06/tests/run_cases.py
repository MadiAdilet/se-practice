"""Run the same preregistered HTTP cases against either local quote service."""

import argparse
import json
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit
from urllib.request import urlopen


def request(url):
    try:
        response = urlopen(url, timeout=5)
    except HTTPError as error:
        response = error
    with response:
        body = response.read().decode("utf-8")
        try:
            payload = json.loads(body)
        except json.JSONDecodeError:
            payload = body
        if response.headers.get_content_type() != "application/json":
            return [response.status, {"non_json_content_type": response.headers.get_content_type()}]
        return [response.status, payload]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("base_url")
    args = parser.parse_args()
    endpoint = urlsplit(args.base_url)
    if endpoint.scheme != "http" or endpoint.hostname not in {"127.0.0.1", "localhost"}:
        parser.error("target must be a local HTTP service")
    cases = json.loads(Path(__file__).with_name("cases.json").read_text())
    passed = 0
    for case in cases:
        url = f"{args.base_url.rstrip('/')}/quote?{case['query']}"
        try:
            observed = [request(url) for _ in range(case.get("repeat", 1))]
        except (URLError, TimeoutError, ConnectionError) as error:
            print(f"{case['id']} NOT RUN {error}")
            continue
        expected = json.dumps(case["expected"], sort_keys=True)
        matches = all(json.dumps(item, sort_keys=True) == expected for item in observed)
        passed += matches
        print(f"{case['id']} {'PASS' if matches else 'FAIL'} {json.dumps(observed, separators=(',', ':'))}")
    print(f"{passed}/{len(cases)} passed")
    return 0 if passed == len(cases) else 1


if __name__ == "__main__":
    raise SystemExit(main())
