// Toggle sertifikat Cisco
function toggleCiscoCert() {
  var img = document.getElementById('ciscoCertImg');
  if (img.style.display === 'none' || img.style.display === '') {
    img.style.display = 'block';
  } else {
    img.style.display = 'none';
  }
}
const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.nav-link-button');

function showPage(name) {
  pages.forEach((page) => page.classList.remove('active'));

  const targetPage = document.getElementById(`page-${name}`);
  if (targetPage) {
    targetPage.classList.add('active');
  }

  navLinks.forEach((link) => link.classList.remove('active'));

  const activeLink = document.getElementById(`nav-${name}`);
  if (activeLink) {
    activeLink.classList.add('active');
  }

  closeMobile();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openMobile() {
  document.getElementById('mobileMenu').classList.add('open');
}

function closeMobile() {
  document.getElementById('mobileMenu').classList.remove('open');
}

function openCvPhoto() {
  window.open('cv.png', '_blank');
}

function filterProjects(tag, button) {
  document.querySelectorAll('.filter-tab').forEach((tab) => tab.classList.remove('active'));
  button.classList.add('active');

  document.querySelectorAll('#projectsGrid .project-card[data-tag]').forEach((card) => {
    if (tag === 'all' || card.dataset.tag === tag) {
      card.style.display = '';
      card.style.animation = 'fadeIn 0.3s ease';
    } else {
      card.style.display = 'none';
    }
  });
}

let editMode = false;

function toggleEdit() {
  editMode = !editMode;

  document.getElementById('editLabel').textContent = editMode ? 'Selesai Edit' : 'Mode Edit';
  document.getElementById('editIcon').textContent = editMode ? 'check' : 'edit';

  const editBanner = document.getElementById('editBanner');
  editBanner.classList.toggle('hidden', !editMode);

  document.querySelectorAll('.cv-editable').forEach((element) => {
    if (editMode) {
      element.setAttribute('contenteditable', 'true');
      element.style.cursor = 'text';
      element.style.outline = 'none';

      if (element.classList.contains('cv-field-value') && !element.classList.contains('filled')) {
        element.style.fontStyle = 'normal';
        element.style.color = 'var(--text)';
      }
    } else {
      element.removeAttribute('contenteditable');
      element.style.cursor = '';
    }
  });

  document.querySelectorAll('.edit-hint').forEach((hint) => {
    hint.classList.toggle('show', editMode);
  });
}

document.addEventListener('click', (event) => {
  const pageButton = event.target.closest('[data-page]');
  if (pageButton) {
    showPage(pageButton.dataset.page);
  }

  const actionButton = event.target.closest('[data-action]');
  if (!actionButton) {
    return;
  }

  const action = actionButton.dataset.action;

  if (action === 'open-mobile') {
    openMobile();
  }

  if (action === 'close-mobile') {
    closeMobile();
  }

  if (action === 'open-cv-photo') {
    openCvPhoto();
  }

  if (action === 'toggle-edit') {
    toggleEdit();
  }
});

document.addEventListener('click', (event) => {
  const filterButton = event.target.closest('.filter-tab');
  if (filterButton) {
    filterProjects(filterButton.dataset.tag, filterButton);
  }
});

window.addEventListener('scroll', () => {
  const progressBar = document.getElementById('progress');
  const nav = document.getElementById('mainNav');
  const total = document.body.scrollHeight - window.innerHeight;

  progressBar.style.width = (total > 0 ? window.scrollY / total * 100 : 0) + '%';
  nav.classList.toggle('scrolled', window.scrollY > 10);
});

document.querySelectorAll('.edit-hint').forEach((hint) => hint.classList.remove('show'));
