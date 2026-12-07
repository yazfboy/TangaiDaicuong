const reader = document.querySelector("#reader");
const openLink = document.querySelector("#open-reader");
const zoomButton = document.querySelector("#reader-zoom");
const scroller = document.querySelector("#reader-scroll");
const status = document.querySelector("#reader-status");
const pages = document.querySelector("#reader-pages");
let currentReading;

function showError() {
  status.textContent = "Không hiển thị được tài liệu. Hãy chọn Mở PDF gốc hoặc thử mở lại cửa sổ đọc.";
  status.hidden = false;
}

async function loadPdf(reading) {
  try {
    const pdf = await import("./vendor/pdfjs/pdf.min.mjs");
    if (currentReading !== reading) return;

    pdf.GlobalWorkerOptions.workerSrc = new URL("./vendor/pdfjs/pdf.worker.min.mjs", import.meta.url).href;
    reading.task = pdf.getDocument({ url: openLink.href, useWasm: false });
    const pdfDocument = await reading.task.promise;
    const pdfPages = await Promise.all(
      Array.from({ length: pdfDocument.numPages }, (_, index) => pdfDocument.getPage(index + 1)),
    );
    if (currentReading !== reading) return;

    const pageViews = new Map(pdfPages.map((page) => {
      const viewport = page.getViewport({ scale: 1.5 });
      const canvas = document.createElement("canvas");
      canvas.className = "reader-page";
      canvas.style.aspectRatio = `${viewport.width} / ${viewport.height}`;
      canvas.setAttribute("role", "img");
      canvas.setAttribute("aria-label", `Trang ${page.pageNumber} / ${pdfDocument.numPages}`);
      return [canvas, { page, viewport }];
    }));

    reading.observer = new IntersectionObserver((entries, observer) => {
      if (currentReading !== reading) return;

      for (const { isIntersecting, target: canvas } of entries) {
        if (!isIntersecting) continue;

        observer.unobserve(canvas);
        const { page, viewport } = pageViews.get(canvas);
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        page.render({ canvas, viewport }).promise.catch(() => {
          if (currentReading === reading) showError();
        });
      }
    }, { root: scroller, rootMargin: "240px" });

    pages.replaceChildren(...pageViews.keys());
    for (const canvas of pageViews.keys()) reading.observer.observe(canvas);
    status.hidden = true;
    zoomButton.disabled = false;
  } catch {
    if (currentReading === reading) showError();
  }
}

openLink.addEventListener("click", (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  event.preventDefault();
  reader.showModal();
  scroller.scrollTo(0, 0);
  status.textContent = "Đang mở tài liệu…";
  status.hidden = false;
  currentReading = {};
  void loadPdf(currentReading);
});

zoomButton.addEventListener("click", () => {
  const previousHeight = scroller.scrollHeight;
  const previousTop = scroller.scrollTop;
  const zoomed = pages.classList.toggle("is-zoomed");
  zoomButton.textContent = zoomed ? "Vừa khung" : "Phóng to";
  scroller.scrollTop = previousTop * scroller.scrollHeight / previousHeight;
});

function closeReader() {
  const reading = currentReading;
  currentReading = undefined;
  reading?.observer?.disconnect();
  void reading?.task?.destroy().catch(() => {});
  pages.replaceChildren();
  pages.classList.remove("is-zoomed");
  zoomButton.textContent = "Phóng to";
  zoomButton.disabled = true;
  reader.close();
  openLink.focus({ preventScroll: true });
}

document.querySelector("#close-reader").addEventListener("click", closeReader);
reader.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeReader();
});
