const offerTrack = document.querySelector("#offer-track");

if (offerTrack) {
  document.querySelectorAll("[data-scroll]").forEach((button) => {
    button.addEventListener("click", () => {
      const card = offerTrack.querySelector(".offer-card");
      if (!card) return;
      const styles = getComputedStyle(offerTrack);
      const gap = Number.parseFloat(styles.columnGap) || 0;
      offerTrack.scrollBy({
        left: Number(button.dataset.scroll) * (card.getBoundingClientRect().width + gap),
        behavior: "smooth"
      });
    });
  });
}
