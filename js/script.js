window.addEventListener("message", function (e) {
  if (
    e.origin === "https://calendly.com" &&
    e.data.event === "calendly.page_height"
  ) {
    document.querySelector(".calendly-inline-widget").style.height =
      e.data.payload.height + "px";
  }
});
