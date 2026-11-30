(function () {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    var sections = document.querySelectorAll("main > section, main > .gallery-area, main > .team-area");
    if (!sections.length) {
        return;
    }

    document.documentElement.classList.add("iron-fit-reveal-ready");

    var observer = new IntersectionObserver(function (entries, currentObserver) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                currentObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.08,
        rootMargin: "0px 0px -24px 0px"
    });

    sections.forEach(function (section) {
        section.classList.add("iron-fit-reveal");
        observer.observe(section);
    });
})();
