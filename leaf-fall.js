(function () {
    const layer = document.getElementById('leafLayer');
    if (!layer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const leafCount = window.innerWidth < 650 ? 9 : 17;
    const colors = ['#b9cba9', '#8fa67e', '#d5dfc9'];

    for (let i = 0; i < leafCount; i += 1) {
        const leaf = document.createElement('span');
        leaf.className = 'falling-leaf';
        leaf.style.left = `${Math.random() * 100}%`;
        leaf.style.setProperty('--fall-time', `${11 + Math.random() * 12}s`);
        leaf.style.setProperty('--fall-delay', `${-Math.random() * 18}s`);
        leaf.style.setProperty('--leaf-color', colors[i % colors.length]);
        layer.appendChild(leaf);
    }
})();
