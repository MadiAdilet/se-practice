import argparse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

from logic import RateUnavailable, quote
from output import send_json
from validation import parse_quote


class QuoteHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        route, _, query = self.path.partition("?")
        if route != "/quote":
            send_json(self, 404, {"error": "NOT_FOUND"})
            return
        try:
            room, hours = parse_quote(query)
        except ValueError:
            send_json(self, 400, {"error": "INVALID_INPUT"})
            return
        try:
            total = quote(room, hours)
        except RateUnavailable:
            send_json(self, 503, {"error": "RATE_UNAVAILABLE"})
            return
        send_json(self, 200, {"total": total})

    def log_message(self, format, *args):
        """Keep incoming request URLs out of the application logs."""


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Local rehearsal room quote API")
    parser.add_argument("--port", type=int, default=8765)
    args = parser.parse_args()
    with ThreadingHTTPServer(("127.0.0.1", args.port), QuoteHandler) as server:
        server.serve_forever()
