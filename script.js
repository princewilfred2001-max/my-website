const cursor = document.querySelector('.cursor-glow');

document.addEventListener('mousemove', (e) => {
    cursor.style.transform = `translate(${e.clientX - 150}px, ${e.clientY - 150}px)`;
});