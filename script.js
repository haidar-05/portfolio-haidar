function showProjects() {
  const projects = document.getElementById("projects");

  // munculin section
  projects.classList.remove("hidden");

  // kasih animasi
  projects.classList.add("show");

  // auto scroll halus
  projects.scrollIntoView({
    behavior: "smooth",
  });
}
