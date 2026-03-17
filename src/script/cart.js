// Banco de Dados de Artigos do Blog
const posts = [
    { 
        id: 1, 
        title: "Trilha Front-end 2026", 
        category: "codigo", 
        img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1470", 
        desc: "O que estudar para se destacar no front-end em 2026: do JS moderno ao Astro.",
        date: "15 Mar, 2026",
        link: "./posts/frontend-2026.html"
    },
    { 
        id: 2, 
        title: "Back-end: O Guia de Escalabilidade", 
        category: "codigo", 
        img: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=1631", 
        desc: "Como construir sistemas robustos e escaláveis focando em arquitetura e Go.",
        date: "14 Mar, 2026",
        link: "./posts/backend-escalabilidade.html"
    },
    { 
        id: 3, 
        title: "Hardware Master: Estações de Trabalho", 
        category: "setup", 
        img: "../assets/handware].jpg", 
        desc: "Dicas de notebook, montagem de PC passo a passo e configuração de ambiente.",
        date: "13 Mar, 2026",
        link: "./posts/hardware-master.html"
    },
    { 
        id: 4, 
        title: "Fullstack: Desenvolvimento Moderno", 
        category: "codigo", 
        img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1472", 
        desc: "Sobrevivendo ao ecossistema Fullstack e o segredo do setup produtivo.",
        date: "12 Mar, 2026",
        link: "./posts/fullstack-setup-2026.html"
    },
    { 
        id: 5, 
        title: "Sistemas & Produtividade", 
        category: "produtividade", 
        img: "../assets/vsocode.jpeg", 
        desc: "Como manter o foco e otimizar seu workflow através de processos eficientes.",
        date: "10 Mar, 2026",
        link: "./posts/produtividade-dev.html"
    },
    { 
        id: 6, 
        title: "Ferramentas para Desenvolvedores", 
        category: "setup", 
        img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1470", 
        desc: "Nossa seleção de periféricos e acessórios essenciais para o seu escritório.",
        date: "08 Mar, 2026",
        link: "./posts/fullstack-setup-2026.html" 
    }
];

const postGrid = document.getElementById('productGrid');
const categoryButtons = document.querySelectorAll('.cat-btn');

function renderPosts(filter = 'todos') {
    if (!postGrid) return;
    
    postGrid.style.opacity = '0';
    
    setTimeout(() => {
        postGrid.innerHTML = '';
        const filtered = filter === 'todos' ? posts : posts.filter(p => p.category === filter);

        filtered.forEach(post => {
            postGrid.innerHTML += `
                <a href="${post.link}" class="menu-card">
                    <div style="position: relative;">
                        <img src="${post.img}" alt="${post.title}">
                        <span class="category-tag">${post.category}</span>
                    </div>
                    <span class="post-date">${post.date}</span>
                    <h4>${post.title}</h4>
                    <p>${post.desc}</p>
                    <span class="btn-link">Acessar fonte &rarr;</span>
                </a>
            `;
        });
        postGrid.style.opacity = '1';
    }, 200);
}

if (categoryButtons) {
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector('.cat-btn.active')?.classList.remove('active');
            btn.classList.add('active');
            renderPosts(btn.dataset.filter);
        });
    });
}

document.addEventListener('DOMContentLoaded', () => renderPosts());
