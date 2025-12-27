window.addEventListener('resize', function() {
    const headerHeight = document.querySelector('header').offsetHeight;
    document.querySelector('.navbar').style.top = `${headerHeight}px`;
});
window.dispatchEvent(new Event('resize'));