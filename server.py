import os
import sys
import threading
import webbrowser
import uvicorn
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

PORT = 8765
ROOT = os.path.dirname(os.path.abspath(__file__))

app = FastAPI(title="MDU BCA-302 Hindi Video Classroom")
app.mount("/", StaticFiles(directory=ROOT, html=True), name="static")

if __name__ == "__main__":
    url = f"http://127.0.0.1:{PORT}/index.html"
    print(f"MDU Computer Graphics Hindi Video Classroom running at: {url}", flush=True)
    if "--no-open" not in sys.argv:
        threading.Timer(0.9, lambda: webbrowser.open(url)).start()
    uvicorn.run(app, host="127.0.0.1", port=PORT, log_level="warning")
