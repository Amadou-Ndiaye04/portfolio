// Menu mobile toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Fermer le menu mobile quand on clique sur un lien
const mobileLinks = document.querySelectorAll('#mobile-menu a');
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// Données des compétences
const skills = [
    { name: 'HTML', icon: 'fab fa-html5', color: 'text-orange-500' },
    { name: 'CSS', icon: 'fab fa-css3-alt', color: 'text-blue-500' },
    { name: 'JavaScript', icon: 'fab fa-js', color: 'text-yellow-500' },
    { name: 'React', icon: 'fab fa-react', color: 'text-blue-400' },
    { name: 'Node.js', icon: 'fab fa-node', color: 'text-green-600' },
    { name: 'Tailwind CSS', icon: 'fab fa-tailwindcss', color: 'text-cyan-500' },
    { name: 'Python', icon: 'fab fa-python', color: 'text-blue-600' },
    { name: 'MySQL', icon: 'fas fa-database', color: 'text-orange-600' },
    { name: 'GitHub', icon: 'fab fa-github', color: 'text-gray-800' },
    { name: 'VS Code', icon: 'fas fa-code', color: 'text-blue-600' },
    { name: 'Linux', icon: 'fab fa-linux', color: 'text-gray-700' },
    { name: 'TypeScript', icon: 'fas fa-code', color: 'text-blue-700' }
];

// Charger les compétences
const skillsContainer = document.getElementById('skills-container');
if (skillsContainer) {
    skills.forEach(skill => {
        const skillElement = document.createElement('div');
        skillElement.className = 'bg-white p-4 rounded-lg shadow-md text-center hover:shadow-lg transition transform hover:scale-105 skill-tag';
        skillElement.innerHTML = `
            <i class="${skill.icon} ${skill.color} text-4xl mb-2"></i>
            <p class="font-semibold text-gray-700">${skill.name}</p>
        `;
        skillsContainer.appendChild(skillElement);
    });
}

// Données des projets
const projects = [
    {
        title: 'Unipro',
        description: 'Application de gestion universitaire',
        technologies: ['HTML', 'CSS', 'JavaScript'],
        year: '2026',
        link: '#',
        image: 'téléchargement.jpg' 
    },
    {
        title: 'PAN parfumerie',
        description: 'Site e-commerce pour une parfumerie',
        technologies: ['HTML', 'CSS', 'JavaScript', 'Tailwindcss'],
        year: '2026',
        link: '#',
        image: 'images.jpg' 
    }
];

// Charger les projets
const projectsContainer = document.getElementById('projects-container');

projects.forEach(project => {
    const projectElement = document.createElement('div');
    projectElement.className = 'bg-white rounded-lg shadow-md overflow-hidden';
    
    projectElement.innerHTML = `
        <img src="${project.image}" alt="${project.title}" class="w-full h-48 object-cover">
        <div class="p-4">
            <h3 class="text-xl font-bold mb-2">${project.title}</h3>
            <p class="text-gray-600 mb-2">${project.description}</p>
            <div class="flex flex-wrap gap-2 mb-2">
                ${project.technologies.map(tech => `<span class="bg-gray-200 px-2 py-1 rounded text-sm">${tech}</span>`).join('')}
            </div>
            <p class="text-sm text-gray-500 mb-2">Année: ${project.year}</p>
            <a href="${project.link}" class="inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Voir le projet</a>
        </div>
    `;
    
    projectsContainer.appendChild(projectElement);
});

// Smooth scroll pour les ancres
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animation au scroll (optionnel)
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav a');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionBottom = sectionTop + section.offsetHeight;
        const scroll = window.scrollY;
        
        if (scroll >= sectionTop && scroll < sectionBottom) {
            navLinks.forEach(link => {
                link.classList.remove('text-blue-600');
                if (link.getAttribute('href') === `#${section.id}`) {
                    link.classList.add('text-blue-600');
                }
            });
        }
    });
});