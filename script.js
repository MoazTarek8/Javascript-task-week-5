const container = document.getElementById('projects-container');

const totalProjects = 18;

for (let i = 1; i <= totalProjects; i++) {
  const card = document.createElement('div');
  card.classList.add('card');

  const title = document.createElement('h2');
  title.textContent = `project ${i}`;

  const author = document.createElement('p');
  author.textContent = 'Moaz';

  card.appendChild(title);
  card.appendChild(author);
  container.appendChild(card);
}
