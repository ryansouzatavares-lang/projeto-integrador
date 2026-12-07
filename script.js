document.addEventListener('DOMContentLoaded', () => {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.card');
  const searchInput = document.getElementById('searchInput');

  // Filtro por botão de Unidade Temática
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filter = btn.getAttribute('data-filter');
      searchInput.value = ''; // Limpa a busca ao trocar de aba

      cards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-unit') === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // Busca em tempo real por texto ou código BNCC
  searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase().trim();
    
    // Reseta os botões de filtro para "Todas as Unidades" durante a busca
    filterBtns.forEach(b => b.classList.remove('active'));
    document.querySelector('[data-filter="all"]').classList.add('active');

    cards.forEach(card => {
      const text = card.innerText.toLowerCase();
      if (text.includes(term)) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});
