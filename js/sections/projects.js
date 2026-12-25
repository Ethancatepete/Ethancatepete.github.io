import { site } from '../data.js';

function renderProject(project) {
  const article = document.createElement('article');
  article.dataset.projectId = project.id;
  const header = document.createElement('header');
  const title = document.createElement('h3');
  if (project.link) {
    const link = document.createElement('a');
    link.href = project.link;
    link.textContent = project.name;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', `${project.name} on GitHub (opens in a new tab)`);
    title.append(link);
  } else {
    title.textContent = project.name;
  }
  const dates = document.createElement('p');
  dates.className = 'project-dates';
  dates.textContent = project.dates;
  header.append(title, dates);

  const description = document.createElement('p');
  project.description.split('**').forEach((text, index) => {
    if (index % 2 === 0) {
      description.append(text);
    } else {
      const emphasis = document.createElement('strong');
      emphasis.textContent = text;
      description.append(emphasis);
    }
  });
  const stack = document.createElement('p');
  stack.className = 'project-stack';
  stack.textContent = project.stack.join(' · ');
  article.append(header, description, stack);
  return article;
}

export function init() {
  const root = document.getElementById('projects');
  const list = document.createElement('div');
  list.className = 'wrap selected-projects';
  const heading = document.createElement('h2');
  heading.id = 'projects-title';
  heading.textContent = 'Selected Projects';
  root.setAttribute('aria-labelledby', heading.id);
  list.append(heading, ...site.projects.map(renderProject));
  root.replaceChildren(list);
}
