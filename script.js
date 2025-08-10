// Guardar tudo dentro de DOMContentLoaded para evitar queries nulas
document.addEventListener('DOMContentLoaded',()=>{
  // Menu mobile com toggle de classe (mais previsível que manipular inline styles)
  const menuBtn = document.getElementById('menuBtn');
  const mainNav = document.getElementById('mainNav');
  menuBtn && menuBtn.addEventListener('click', ()=>{
    document.body.classList.toggle('nav-open');
    // se queremos, togglar display de nav para acessibilidade
    if(window.getComputedStyle(mainNav).display === 'none'){
      mainNav.style.display = 'flex';
    } else if(window.innerWidth <= 900) {
      // fechar quando em mobile
      if(document.body.classList.contains('nav-open')) mainNav.style.display='flex';
      else mainNav.style.display='none';
    }
  });

  // Atualiza ano no rodapé
  const yearEl = document.getElementById('year');
  yearEl && (yearEl.textContent = new Date().getFullYear());

  // Projetos (dinâmicos)
  const projects = [
    {id:'projeto1',title:'Projeto 1 — Landing Page',desc:'Landing responsiva com animações 8-bit.',img:'assets/project-1-placeholder.png',link:'projeto1.html'},
    {id:'projeto2',title:'Projeto 2 — E-commerce',desc:'Loja online com carrinho integrado.',img:'assets/project-2-placeholder.png',link:'projeto2.html'},
    {id:'projeto3',title:'Projeto 3 — Dashboard',desc:'Dashboard com pipelines CI/CD.',img:'assets/project-3-placeholder.png',link:'projeto3.html'},
    {id:'projeto4',title:'Projeto 4 — App Pixel Chat',desc:'Aplicativo de chat com estilo retrô.',img:'assets/project-4-placeholder.png',link:'projeto4.html'},
    {id:'projeto5',title:'Projeto 5 — Pixel Blog',desc:'Blog minimalista com comentários.',img:'assets/project-5-placeholder.png',link:'projeto5.html'},
    {id:'projeto6',title:'Projeto 6 — Pixel Blog',desc:'Blog minimalista com comentários.',img:'assets/project-6-placeholder.png',link:'projeto6.html'}
  ];

  const grid = document.getElementById('projectsGrid');
  if(grid){
    grid.innerHTML = '';
    projects.forEach(p=>{
      const card = document.createElement('article');
      card.className = 'card';
      card.innerHTML = `
        <a href="${p.link}"><img src="${p.img}" alt="${p.title}" class="pixel-img"/></a>
        <h4 class="card-title">${p.title}</h4>
        <p class="card-desc">${p.desc}</p>
        <a class="card-link" href="${p.link}">VER PROJETO</a>
      `;
      grid.appendChild(card);
    });
  }

  // Formspree: feedback simples (não impede envio)
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', (e)=>{
      // pequena validação local
      const name = contactForm.querySelector('[name="name"]').value.trim();
      const email = contactForm.querySelector('[name="email"]').value.trim();
      const message = contactForm.querySelector('[name="message"]').value.trim();
      if(!name || !email || !message){
        e.preventDefault();
        alert('Por favor, preencha todos os campos antes de enviar.');
        return;
      }
      // Deixe o form submeter normalmente para Formspree. Você pode alterar para AJAX se preferir.
      // Mostra uma mensagem amigável após envio usando query param do Formspree (opcional).
    });
  }
// Botão do mouse retrô
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('nav ul');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        if (navMenu.classList.contains('open')) {
            navMenu.classList.remove('open');
            navMenu.classList.add('closed');
        } else {
            navMenu.classList.remove('closed');
            navMenu.classList.add('open');
        }
    });
}
// Fim do Botão do mouse retrô

// Troca cursor ao clicar
document.addEventListener('mousedown', function() {
  document.body.classList.add('clicking');
});

document.addEventListener('mouseup', function() {
  document.body.classList.remove('clicking');
});


});
