import { createRoot } from "react-dom/client";
import { Watch } from "./Watch";
import { indexKjv } from "./scripture.mjs";
import source from "kjv/json/verses-1769.json?url";
import teachingMap from "./test-teaching.json";
import shortMap from "./test-short.json";
import "./watch.css";

const root = createRoot(document.getElementById("root")!);

async function openPreview() {
  const response = await fetch(source, { credentials: "omit" });
  if (!response.ok) throw new Error("Bible unavailable");
  const scripture = indexKjv(await response.json());
  // Switching media requires a matching map. An unrelated cut cannot inherit
  // test timestamps or captions just because a CDN host was configured.
  const teachingId = import.meta.env.VITE_LOCKLIEL_BUNNY_TEACHING_ID || "test-teaching";
  const shortId = import.meta.env.VITE_LOCKLIEL_BUNNY_SHORT_ID || "test-short";
  const teaching = scripture.bindMap(teachingMap, teachingId);
  const short = scripture.bindMap(shortMap, shortId);
  root.render(<Watch scripture={scripture} teaching={teaching} short={short} teachingId={teachingId} shortId={shortId} />);
}

openPreview().catch(() => {
  root.render(
    <div className="loading" role="alert">
      <p>The Bible or video references could not be loaded.</p>
      <button onClick={() => location.reload()}>Try again</button>
    </div>
  );
});
