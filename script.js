console.log("JS connected!");

const projects = [
  { id: 1, title: "Перша сторінка", tech: "HTML, Git", link: "https://vikavsolo.github.io/my-web-project/" },
  { id: 2, title: "Адаптивна верстка", tech: "CSS Flexbox і Grid", link: "https://vikavsolo.github.io/lab3/" },
  { id: 3, title: "Інтерактивне портфоліо", tech: "JavaScript", link: "https://vikavsolo.github.io/lab5/" }
];

function createProjectCard(project) {
  return `
    <article class="project-card">
      <h3>${project.title}</h3>
      <p>${project.tech}</p>
      <a href="${project.link}">Відкрити: ${project.title}</a>
    </article>
  `;
}

const container = document.querySelector('#projects-container');

function renderProjects(list) {
  if (!container) return;
  if (list.length === 0) {
    container.innerHTML = '<p class="empty">Нічого не знайдено</p>';
    return;
  }
  container.innerHTML = list.map(project => createProjectCard(project)).join('');
}

renderProjects(projects);

const searchInput = document.querySelector('#search-input');
if (searchInput) {
  searchInput.addEventListener('input', () => {
    const value = searchInput.value.trim().toLowerCase();
    const filtered = projects.filter(project =>
      project.title.toLowerCase().includes(value) ||
      project.tech.toLowerCase().includes(value)
    );
    renderProjects(filtered);
  });
}

const themeBtn = document.querySelector('#theme-toggle');
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
  });
}

const openBtn = document.querySelector('#open-modal');
const closeBtn = document.querySelector('#close-modal');
const modal = document.querySelector('#modal');
if (openBtn && closeBtn && modal) {
  openBtn.addEventListener('click', () => modal.classList.add('is-open'));
  closeBtn.addEventListener('click', () => modal.classList.remove('is-open'));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') modal.classList.remove('is-open');
  });
}

const form = document.querySelector('#contact-form');
const nameInput = document.querySelector('#user-name');
const nameError = document.querySelector('#name-error');

if (form && nameInput && nameError) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (nameInput.value.trim().length < 2) {
      nameError.textContent = "Ім'я має містити щонайменше 2 символи";
    } else {
      nameError.textContent = "";
      alert("Форму відправлено!");
    }
  });

  nameInput.addEventListener('input', () => {
    if (nameInput.value.trim().length >= 2) {
      nameError.textContent = "";
    }
  });
}