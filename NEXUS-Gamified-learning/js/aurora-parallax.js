(() => {
    const root = document.documentElement;
    let raf = 0;
    let tx = window.innerWidth * 0.5;
    let ty = window.innerHeight * 0.3;

    function apply() {
        raf = 0;
        root.style.setProperty("--mx", `${tx}px`);
        root.style.setProperty("--my", `${ty}px`);
    }

    function onMove(e) {
        tx = e.clientX;
        ty = e.clientY;
        if (!raf) raf = requestAnimationFrame(apply);
    }

    window.addEventListener("mousemove", onMove, { passive: true });
})();
