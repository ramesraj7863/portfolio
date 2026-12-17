// =====================================================
// Rameshraj Bhattarai (RRB) — Portfolio Interactions
// =====================================================

document.addEventListener('DOMContentLoaded', () => {
  // Set current year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile menu toggle
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // Toast helper
  const toastEl = document.getElementById('toast');
  let toastTimer;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3000);
  }

  // Collapsible IOE-TU Core Subjects Accordion
  const coreToggle = document.getElementById('coreToggle');
  const coreContent = document.getElementById('coreContent');
  const coreIcon = document.getElementById('coreIcon');

  coreToggle.addEventListener('click', () => {
    const expanded = coreToggle.getAttribute('aria-expanded') === 'true';
    coreToggle.setAttribute('aria-expanded', String(!expanded));
    coreIcon.textContent = expanded ? '+' : '−';
    coreContent.style.maxHeight = expanded ? '0px' : `${coreContent.scrollHeight}px`;
  });

  // Project Detail Modal
  const projectData = {
    cnn: {
      badge: 'Deep Learning • Computer Vision',
      title: 'Handwritten Digit Recognition Using CNN',
      desc: 'An academic deep learning project designed to accurately classify handwritten digits from image inputs using a Convolutional Neural Network.',
      points: [
        'Applies convolutional and pooling layers to extract spatial features from digit images.',
        'Implements neural network classification concepts for multi-class recognition.',
        'Demonstrates practical deep learning workflow from preprocessing to prediction.'
      ],
      tags: ['Python', 'CNN', 'Deep Learning', 'Image Classification', 'Computer Vision']
    },
    fraud: {
      badge: 'Machine Learning • FinTech',
      title: 'Credit Card Fraud Detection',
      desc: 'A machine learning classification project built to identify legitimate versus fraudulent credit card transactions using two independent models and an interactive UI.',
      points: [
        'Compares Multilayer Perceptron (MLP) and LightGBM as independent classification models.',
        'Focuses on reliable binary classification for imbalanced transaction data.',
        'Includes an interactive user interface for testing and exploring predictions.'
      ],
      tags: ['Python', 'MLP', 'LightGBM', 'Machine Learning', 'Interactive UI']
    }
  };

  const modalBackdrop = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalBadge = document.getElementById('modalBadge');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalPoints = document.getElementById('modalPoints');
  const modalTags = document.getElementById('modalTags');

  document.querySelectorAll('.open-modal').forEach(btn => {
    btn.addEventListener('click', () => {
      const data = projectData[btn.dataset.project];
      if (!data) return;
      modalBadge.textContent = data.badge;
      modalTitle.textContent = data.title;
      modalDesc.textContent = data.desc;
      modalPoints.innerHTML = data.points.map(p => `<li>${p}</li>`).join('');
      modalTags.innerHTML = data.tags.map(t => `<span>${t}</span>`).join('');
      modalBackdrop.classList.add('open');
      modalBackdrop.setAttribute('aria-hidden', 'false');
    });
  });

  function closeModal() {
    modalBackdrop.classList.remove('open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
  }

  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', e => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });

  // Copy to Clipboard Buttons
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        showToast('Copy failed. Please copy manually.');
      }
    });
  });

  // Direct WhatsApp & Gmail Form
  const senderName = document.getElementById('senderName');
  const senderEmail = document.getElementById('senderEmail');
  const senderMessage = document.getElementById('senderMessage');

  const WHATSAPP_NUMBER = '9779705381320';
  const GMAIL_ADDRESS = 'ramesraj7863@gmail.com';

  function validateForm() {
    const name = senderName.value.trim();
    const message = senderMessage.value.trim();
    if (!name || !message) {
      showToast('Please enter your name and message.');
      return null;
    }
    return {
      name,
      email: senderEmail.value.trim(),
      message
    };
  }

  document.getElementById('sendWhatsApp').addEventListener('click', () => {
    const data = validateForm();
    if (!data) return;
    const text = `Hello Rameshraj,%0A%0AMy name is ${encodeURIComponent(data.name)}.` +
      (data.email ? `%0AEmail: ${encodeURIComponent(data.email)}` : '') +
      `%0A%0A${encodeURIComponent(data.message)}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank', 'noopener');
    showToast('Opening WhatsApp...');
  });

  document.getElementById('sendGmail').addEventListener('click', () => {
    const data = validateForm();
    if (!data) return;
    const subject = encodeURIComponent(`Portfolio Inquiry from ${data.name}`);
    const body = encodeURIComponent(
      `Hello Rameshraj,

My name is ${data.name}.` +
      (data.email ? `
Email: ${data.email}` : '') +
      `

${data.message}`
    );
    window.open(`mailto:${GMAIL_ADDRESS}?subject=${subject}&body=${body}`, '_self');
    showToast('Opening email client...');
  });

  // Scroll Reveal Observer
  const revealItems = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach(el => observer.observe(el));
});
