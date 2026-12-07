# 로컬 미리보기 서버: 이 폴더에서  py serve.py  실행 후 http://localhost:8080 접속
# Netlify처럼 /start -> start.html, /pages/about -> pages/about.html 로 연결합니다.
import http.server, os, socketserver, sys
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
ROOT = os.path.dirname(os.path.abspath(__file__))
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def send_head(self):
        path = self.path.split('?', 1)[0].split('#', 1)[0]
        fs = self.translate_path(path)
        if not os.path.exists(fs):
            for cand in (fs + '.html', os.path.join(os.path.dirname(fs), os.path.basename(fs).capitalize() + '.html')):
                if os.path.exists(cand):
                    self.path = path + ('.html' if cand == fs + '.html' else '')
                    if cand != fs + '.html': self.path = os.path.dirname(path) + '/' + os.path.basename(cand)
                    break
        return super().send_head()
socketserver.TCPServer.allow_reuse_address = True
with socketserver.ThreadingTCPServer(('127.0.0.1', PORT), H) as s:
    print(f'미리보기: http://localhost:{PORT}  (끄려면 Ctrl+C)')
    s.serve_forever()
