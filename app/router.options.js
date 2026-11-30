export default {
  scrollBehavior(to) {
    if (to.hash && to.hash !== "#") {
      const elem = document.getElementById(to.hash.substr(1));
      if (elem) return window.scrollTo({ top: elem.offsetTop, behavior: "smooth" });
      // the history timeline is fetched after mount, so its anchors do not exist
      // yet on a cold load; that page scrolls itself once they do
      return false;
    }
    return window.scrollTo({ top: 0, behavior: "smooth" });
  },
};
