import os, json, socket
from http.server import SimpleHTTPRequestHandler, HTTPServer

def get_ip():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except:
        return "127.0.0.1"

def scan_photos():
    res = {}
    for root, dirs, files in os.walk("photos"):
        imgs = [os.path.join(root, f).replace("\\", "/") for f in sorted(files) if f.lower().endswith((".jpg", ".jpeg", ".png"))]
        if imgs:
            res[os.path.basename(root)] = imgs
    return res

class AutoHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/api/photos.js":
            data = "var AUTO_PHOTOS = " + json.dumps(scan_photos(), ensure_ascii=False) + ";"
            self.send_response(200)
            self.send_header("Content-Type", "application/javascript; charset=utf-8")
            self.end_headers()
            self.wfile.write(data.encode("utf-8"))
        else:
            super().do_GET()

print("=== СЕРВЕР 'ТОРГОВКА ГОЛУБЕЙ PRO' ЗАПУЩЕН ===")
print("На ноутбуке: http://localhost:8090")
print("На телефоне (S4 / HD2): http://" + get_ip() + ":8090")
HTTPServer(("0.0.0.0", 8090), AutoHandler).serve_forever()
