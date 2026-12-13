"""
HemodynIQ Local Development & Practical Lab Server (Zero-Password)
- Multi-threaded, zero-cache HTTP static server for ES6 modules
- Optional local backup archiving of submitted student reports into submitted_reports/
- No SMTP passwords or credentials stored anywhere on disk
- Direct email delivery is handled passwordlessly via Formspree or Microsoft Power Automate
"""
import datetime
import http.server
import json
import os
import re
import sys
import urllib.parse

PORT = next((int(arg) for arg in sys.argv[1:] if arg.isdigit()), 8080)
ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
REPORTS_DIR = os.path.join(ROOT_DIR, "submitted_reports")


def safe_filename_part(text, fallback="student"):
    cleaned = re.sub(r"[^A-Za-z0-9_-]+", "_", str(text or "").strip())
    cleaned = cleaned.strip("_")[:48]
    return cleaned or fallback


def archive_report(payload):
    os.makedirs(REPORTS_DIR, exist_ok=True)
    summary = payload.get("summary") or {}
    student = summary.get("student") or {}
    stamp = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
    sid = safe_filename_part(student.get("studentId"), "NOID")
    sname = safe_filename_part(student.get("fullName"), "Student")
    vcode = safe_filename_part(summary.get("verificationCode"), "CODE")
    base = f"{stamp}_{sid}_{sname}_{vcode}"

    json_path = os.path.join(REPORTS_DIR, f"{base}.json")
    html_path = os.path.join(REPORTS_DIR, f"{base}.html")

    with open(json_path, "w", encoding="utf-8") as jf:
        json.dump(payload, jf, ensure_ascii=False, indent=2)

    if payload.get("htmlReport"):
        with open(html_path, "w", encoding="utf-8") as hf:
            hf.write(payload["htmlReport"])

    return os.path.basename(json_path)


class NoCacheHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT_DIR, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

    def send_json(self, status_code, obj):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def is_protected_path(self, raw_path):
        parsed = urllib.parse.urlsplit(raw_path).path.lstrip("/").lower()
        return parsed.startswith("submitted_reports/") or parsed == "submitted_reports"

    def do_GET(self):
        parsed_path = urllib.parse.urlsplit(self.path).path
        if parsed_path == "/api/report-status":
            self.send_json(
                200,
                {
                    "serverAvailable": True,
                    "localArchiveEnabled": True,
                },
            )
            return

        if self.is_protected_path(self.path):
            self.send_json(403, {"ok": False, "error": "Forbidden"})
            return

        super().do_GET()

    def do_POST(self):
        parsed_path = urllib.parse.urlsplit(self.path).path
        if parsed_path != "/api/archive-report":
            self.send_json(404, {"ok": False, "error": "Not found"})
            return

        try:
            content_len = int(self.headers.get("Content-Length", "0"))
            if content_len <= 0 or content_len > 2_000_000:
                self.send_json(400, {"ok": False, "error": "Invalid payload size"})
                return
            raw_body = self.rfile.read(content_len)
            payload = json.loads(raw_body.decode("utf-8"))
        except Exception as exc:
            self.send_json(400, {"ok": False, "error": f"Invalid JSON: {exc}"})
            return

        summary = payload.get("summary") or {}
        student = summary.get("student") or {}
        if not student.get("fullName") or not student.get("studentId"):
            self.send_json(400, {"ok": False, "error": "Student fullName and studentId are required"})
            return

        saved_file = archive_report(payload)
        print(f"[HemodynIQ] Archived backup copy: {saved_file}", flush=True)
        self.send_json(
            200,
            {
                "ok": True,
                "savedLocally": True,
                "savedFile": saved_file,
            },
        )

    def handle(self):
        try:
            super().handle()
        except (ConnectionAbortedError, ConnectionResetError, BrokenPipeError):
            pass


class ReusableThreadingHTTPServer(http.server.ThreadingHTTPServer):
    allow_reuse_address = True
    daemon_threads = True


if __name__ == "__main__":
    with ReusableThreadingHTTPServer(("127.0.0.1", PORT), NoCacheHTTPRequestHandler) as httpd:
        print(
            f"HemodynIQ Multi-Threaded No-Cache Server running at http://127.0.0.1:{PORT} (and http://localhost:{PORT})",
            flush=True,
        )
        httpd.serve_forever()
