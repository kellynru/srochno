const menu = document.querySelector('#menu');
menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) menu.open = false;
});

const ratingBadge = document.querySelector('.rating-badge');
if (ratingBadge) {
    const resizeBadge = new ResizeObserver(([entry]) => {
        ratingBadge.style.setProperty('--badge-scale', entry.contentRect.width / 150);
    });
    resizeBadge.observe(ratingBadge);
}
