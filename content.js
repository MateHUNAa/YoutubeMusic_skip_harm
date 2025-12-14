(() => {
     let lastClickAt = 0;
     const MIN_CLICK_INTERVAL_MS = 1500;

     const isVisible = (el) => {
          if (!el) return false;
          const rect = el.getBoundingClientRect();
          return rect.width > 0 && rect.height > 0;
     };

     const findContinueBtn = () => {
          return document.querySelector("#error-wrapper #buttons yt-button-renderer#button button");
     };

     const tryClick = () => {
          const btn = findContinueBtn();
          if (!btn) return console.warn("Failed to find continue button");

          const ariaDisabled = btn.getAttribute("aria-disabled");
          if (btn.disabled || ariaDisabled == "true") return console.warn("Continue button is disabled.");
          if (!isVisible(btn)) return console.warn("Button is not visible.");

          if (btn.dataset.autoClicked === "1") return console.warn("Button has already been clicked.");

          const now = Date.now();
          if (now - lastClickAt < MIN_CLICK_INTERVAL_MS) return;

          btn.dataset.autoClicked = "1";
          lastClickAt = now;
          btn.click();
     };

     let scheduled = false;
     const scheduleTryClick = () => {
          if (scheduled) return;
          scheduled = true;
          queueMicrotask(() => {
               scheduled = false;
               tryClick();
          });
     };

     tryClick();

     const obs = new MutationObserver(() => scheduleTryClick);
     obs.observe(document.documentElement, { childList: true, subtree: true });

     setInterval(tryClick, 2000);
})();
