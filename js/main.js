/* Punto de entrada: crea la app cuando el DOM está listo. */
window.addEventListener('DOMContentLoaded', () => {
    window.fluentLab = new FluentLabApp();
    if (window.lucide) lucide.createIcons();
});
