import { announcement } from "content/voice";

export function AnnouncementBar() {
  return (
    <div className="bg-iksir-forest text-iksir-parchment">
      <div className="iksir-container flex items-center justify-center gap-3 py-2.5 text-[11px] tracking-[0.18em] uppercase md:gap-10">
        {announcement.map((line, i) => (
          <span
            key={line}
            className={
              i === 0
                ? "font-mono-data"
                : "hidden font-mono-data md:inline-flex md:items-center md:gap-10"
            }
          >
            {i !== 0 && (
              <span aria-hidden className="text-iksir-gold-soft">
                ·
              </span>
            )}
            {line}
          </span>
        ))}
      </div>
    </div>
  );
}
