// Clips play only while they are on screen. With "reduce motion" on, the still picture stays.
const clips = document.querySelectorAll('video');
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const watcher = new IntersectionObserver(entries => {
        for (const { target, isIntersecting } of entries) {
            if (isIntersecting) target.play().catch(() => {});
            else target.pause();
        }
    }, { threshold: 0.25 });
    clips.forEach(clip => watcher.observe(clip));
}
