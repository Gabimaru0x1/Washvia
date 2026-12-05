let activeLocks = 0;
let originalDocumentOverflow = "";
let originalBodyPaddingRight = "";

export function lockModalScroll() {
  if (activeLocks === 0) {
    originalDocumentOverflow = document.documentElement.style.overflow;
    originalBodyPaddingRight = document.body.style.paddingRight;

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    const bodyPaddingRight =
      Number.parseFloat(window.getComputedStyle(document.body).paddingRight) ||
      0;

    document.documentElement.style.overflow = "hidden";

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${
        bodyPaddingRight + scrollbarWidth
      }px`;
    }
  }

  activeLocks += 1;
}

export function unlockModalScroll() {
  activeLocks = Math.max(0, activeLocks - 1);

  if (activeLocks === 0) {
    document.documentElement.style.overflow = originalDocumentOverflow;
    document.body.style.paddingRight = originalBodyPaddingRight;
  }
}
