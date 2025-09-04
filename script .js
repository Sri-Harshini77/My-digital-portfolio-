// ===== Typing Effect for Name =====

const nameElement = document.getElementById('name');

const nameText = "Hi, I'm Sri Harshini K";

let i = 0;

function typeName() {

  if (i < nameText.length) {

    nameElement.innerHTML += nameText.charAt(i);

    i++;

    setTimeout(typeName, 150);

  }

}

typeName();

// ===== Projects Data =====

const projects = [

  { title: "Portfolio Website", description: "A responsive website to showcase my work and skills." },

  { title: "Calculator App", description: "A simple calculator using HTML, CSS, and JavaScript." },

  { title: "To-Do List", description: "A task manager app to organize daily goals." }

];

const projectsContainer = document.getElementById('projects-container');

projects.forEach(project => {

  const card = document.createElement('div');

  card.className = 'card';

  card.innerHTML = `

    <h3>${project.title}</h3>

    <p>${project.description}</p>

    <a href="#" class="btn">View Project</a>

  `;

  projectsContainer.appendChild(card);

});

// ===== Skills Data =====

const skills = ["HTML", "CSS", "JavaScript", "Python Basics", "Problem Solving", "MS Office", "Figma Design"];

const skillsContainer = document.getElementById('skills-container');

skills.forEach(skill => {

  const card = document.createElement('div');

  card.className = 'card';

  card.innerHTML = `<h3>${skill}</h3>`;

  skillsContainer.appendChild(card);

});

// ===== Smooth Scroll for Navigation =====

document.querySelectorAll('nav a').forEach(link => {

  link.addEventListener('click', e => {

    e.preventDefault();

    document.querySelector(link.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });

  });

});