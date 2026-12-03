try {
  if (localStorage.getItem("theme") === "dark") {
    document.documentElement.dataset.theme = "dark";
  }
} catch {
  // The default light theme applies when storage is unavailable.
}
