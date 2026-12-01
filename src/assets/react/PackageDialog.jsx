import * as Dialog from "@radix-ui/react-dialog";
import { useCallback, useEffect, useId, useMemo, useState } from "react";
import { ADDONS, WA_NUMBER, formatRp } from "./pricing-data.js";

/** ⓘ tooltip — same markup/classes as the static ones, so custom.js handles tap & positioning. */
function InfoTip({ label, text }) {
  const id = useId();
  return (
    <span className="info-tip">
      <button
        type="button"
        className="info-tip-btn"
        aria-label={`Penjelasan ${label}`}
        aria-describedby={id}
      >
        <i className="fa-solid fa-circle-info" aria-hidden="true" />
      </button>
      <span className="info-tip-content" role="tooltip" id={id}>
        {text}
      </span>
    </span>
  );
}

const buildMessage = (pkg, lines, total) =>
  `Halo Mediara, saya tertarik dengan paket ${pkg.name} (${formatRp(pkg.price)}).\n\n` +
  `Add-on yang saya pilih:\n${lines.length ? lines.join("\n") : "- Tidak ada"}\n\n` +
  `Estimasi total: ${formatRp(total)}\n\n` +
  `Mohon info langkah selanjutnya. Terima kasih!`;

export default function PackageDialog() {
  const [open, setOpen] = useState(false);
  const [pkg, setPkg] = useState(null);
  // addon id -> quantity (present = selected)
  const [selected, setSelected] = useState({});

  // Any element with data-package-open (the "Pilih Paket" buttons) opens the dialog.
  useEffect(() => {
    const onClick = (e) => {
      const trigger = e.target.closest?.("[data-package-open]");
      if (!trigger) return;
      setPkg({
        id: trigger.dataset.packageOpen,
        name: trigger.dataset.packageName,
        price: Number(trigger.dataset.packagePrice),
      });
      setSelected({});
      setOpen(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Freeze GSAP ScrollSmoother behind the dialog.
  useEffect(() => {
    window.ScrollSmoother?.get?.()?.paused(open);
  }, [open]);

  // Keep wheel/touch scrolling inside the list away from ScrollSmoother's scroll normalizer.
  const scrollAreaRef = useCallback((node) => {
    if (!node) return;
    const stop = (e) => e.stopPropagation();
    node.addEventListener("wheel", stop, { passive: true });
    node.addEventListener("touchmove", stop, { passive: true });
  }, []);

  const addons = useMemo(
    () => (pkg ? ADDONS.filter((a) => !a.packages || a.packages.includes(pkg.id)) : []),
    [pkg]
  );

  // the quantity field may be temporarily empty while typing; count it as 1
  const toQty = (raw) => Math.min(Math.max(parseInt(raw, 10) || 1, 1), 99);
  const chosen = addons
    .filter((a) => a.id in selected)
    .map((a) => {
      const qty = toQty(selected[a.id]);
      return { ...a, qty, subtotal: a.price * qty };
    });
  const total = (pkg?.price ?? 0) + chosen.reduce((sum, a) => sum + a.subtotal, 0);
  const lines = chosen.map((a) =>
    a.unit
      ? `- ${a.name} × ${a.qty} ${a.unit} (${formatRp(a.subtotal)})`
      : `- ${a.name} (${formatRp(a.subtotal)})`
  );
  const waHref = pkg
    ? `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(buildMessage(pkg, lines, total))}`
    : `https://wa.me/${WA_NUMBER}`;

  const toggle = (id, checked) =>
    setSelected((prev) => {
      const next = { ...prev };
      if (checked) next[id] = 1;
      else delete next[id];
      return next;
    });

  // keep the raw text while typing (so the field can be cleared), normalize on blur
  const setQty = (id, value) => setSelected((prev) => ({ ...prev, [id]: value }));
  const normalizeQty = (id) =>
    setSelected((prev) => (id in prev ? { ...prev, [id]: toQty(prev[id]) } : prev));

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="package-overlay" />
        <Dialog.Content className="package-modal">
          {pkg && (
            <>
              <div className="flex items-start justify-between gap-20 sm:px-30 px-20 sm:pt-30 pt-20 pb-20 border-b dark:border-white/10 border-black/10">
                <div>
                  <span className="text-sm text-lightgrey uppercase tracking-wide">
                    Paket dipilih
                  </span>
                  <Dialog.Title className="sm:text-2xxl text-2xl font-semibold dark:text-white text-dark">
                    {pkg.name}
                  </Dialog.Title>
                  <p className="text-primary text-lg font-semibold">{formatRp(pkg.price)}</p>
                </div>
                <Dialog.Close
                  className="size-40 shrink-0 inline-flex items-center justify-center rounded-full dark:bg-white/10 bg-black/5 dark:text-white text-dark cursor-pointer hover:bg-primary hover:text-white duration-300"
                  aria-label="Tutup"
                >
                  <i className="fa-solid fa-xmark" aria-hidden="true" />
                </Dialog.Close>
              </div>

              <div
                ref={scrollAreaRef}
                className="sm:px-30 px-20 py-20 overflow-y-auto overscroll-contain grow"
                data-tip-boundary
              >
                <h3 className="text-lg font-semibold dark:text-white text-dark mb-5">
                  Pilih add-on (opsional)
                </h3>
                <Dialog.Description className="text-sm mb-10">
                  Centang fitur tambahan yang Anda butuhkan. Estimasi total langsung diperbarui.
                </Dialog.Description>
                <ul>
                  {addons.map((a) => {
                    const isOn = a.id in selected;
                    return (
                      <li key={a.id}>
                        <label className="modal-addon">
                          <input
                            type="checkbox"
                            checked={isOn}
                            onChange={(e) => toggle(a.id, e.target.checked)}
                          />
                          <span className="grow dark:text-white text-dark">
                            {a.name} <InfoTip label={a.name} text={a.tip} />
                          </span>
                          {a.unit && (
                            <input
                              type="number"
                              min="1"
                              max="99"
                              className="modal-addon-qty"
                              value={selected[a.id] ?? 1}
                              disabled={!isOn}
                              onChange={(e) => setQty(a.id, e.target.value)}
                              onBlur={() => normalizeQty(a.id)}
                              aria-label={`Jumlah ${a.unit} tambahan`}
                            />
                          )}
                          <span className="text-primary font-semibold whitespace-nowrap text-sm">
                            +{formatRp(a.price)}
                            {a.unit ? `/${a.unit}` : ""}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="sm:px-30 px-20 sm:pb-30 pb-20 pt-20 border-t dark:border-white/10 border-black/10">
                <div className="flex items-end justify-between gap-15 mb-15">
                  <span className="dark:text-white text-dark text-lg">Estimasi total</span>
                  <span
                    className="sm:text-2xxl text-2xl font-semibold dark:text-white text-dark"
                    aria-live="polite"
                  >
                    {formatRp(total)}
                  </span>
                </div>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener"
                  className="btn btn-primary w-full justify-center py-14 gap-10 text-white!"
                >
                  <i className="fa-brands fa-whatsapp text-xl" aria-hidden="true" />
                  <span>Diskusikan via WhatsApp</span>
                </a>
                <p className="text-xs text-lightgrey text-center mt-10">
                  Harga final dikonfirmasi saat diskusi.
                </p>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
