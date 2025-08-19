document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('animal-search');
    const animalSections = document.querySelectorAll('.animal-section');

    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();

        animalSections.forEach(section => {
            const animalName = section.querySelector('h3').textContent.toLowerCase();
            const isVisible = animalName.includes(searchTerm);
            section.style.display = isVisible ? 'block' : 'none';
        });
    });
});