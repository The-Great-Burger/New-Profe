document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('consultationModal');
    const form = document.getElementById('consultationForm');
    const firstInput = document.getElementById('consultationName');

    if (!modal || !form) return;

    const openModal = (event) => {
        if (event) event.preventDefault();

        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');

        window.setTimeout(() => firstInput?.focus(), 180);
    };

    const closeModal = () => {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
    };

    document.addEventListener('click', (event) => {
        const openButton = event.target.closest('[data-modal-open]');
        const closeButton = event.target.closest('[data-modal-close]');

        if (openButton) openModal(event);
        if (closeButton) closeModal();
        if (event.target === modal) closeModal();
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.classList.contains('is-open')) {
            closeModal();
        }
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        form.reset();
        closeModal();
    });
});
