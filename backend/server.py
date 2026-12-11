"""Run the local Python backend."""

import argparse
from http.server import ThreadingHTTPServer

from api.health import handler


def main():
    parser = argparse.ArgumentParser(description="Run the local Hackathon UTE backend.")
    parser.add_argument("--port", type=int, default=8000)
    args = parser.parse_args()

    with ThreadingHTTPServer(("127.0.0.1", args.port), handler) as server:
        print(f"Backend: http://127.0.0.1:{server.server_port}", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped.")


if __name__ == "__main__":
    main()
