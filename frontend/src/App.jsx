import { useState } from "react";

export default function App() {
  const [status, setStatus] = useState("");
  const [checking, setChecking] = useState(false);

  async function checkApi() {
    setChecking(true);
    setStatus("Đang kiểm tra…");

    try {
      const response = await fetch("/api/health");
      if (!response.ok || (await response.json()).status !== "ok") {
        throw new Error("Health check failed");
      }

      setStatus("API đang hoạt động.");
    } catch {
      setStatus("Không kết nối được với API. Kiểm tra server và thử lại.");
    } finally {
      setChecking(false);
    }
  }

  return (
    <main>
      <h1>Hackathon UTE</h1>
      <p>Bấm nút bên dưới để kiểm tra kết nối giữa giao diện và API.</p>
      <button type="button" onClick={checkApi} disabled={checking}>
        Kiểm tra kết nối
      </button>
      <p id="api-status" role="status">{status}</p>
    </main>
  );
}
