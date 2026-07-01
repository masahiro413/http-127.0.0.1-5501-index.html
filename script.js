'use strict';

/* ===== ハンバーガーメニュー ===== */
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  nav.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
});

// ナビリンクをクリックしたらメニューを閉じる
nav.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    nav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

/* ===== アクティブナビリンク (スクロール連動) ===== */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__link');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle(
          'active',
          link.getAttribute('href') === `#${entry.target.id}`
        );
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(section => sectionObserver.observe(section));

/* ===== フェードイン (スクロール) ===== */
const fadeTargets = document.querySelectorAll(
  '.section__title, .about__grid, .skill-card, .project-card, .contact__form'
);

fadeTargets.forEach(el => el.classList.add('fade-in'));

const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

fadeTargets.forEach(el => fadeObserver.observe(el));

/* ===== スキルバー アニメーション ===== */
const skillBars = document.querySelectorAll('.skill-bar');

const barObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target.querySelector('.skill-bar__fill');
      const level = entry.target.dataset.level || '0';
      fill.style.width = `${level}%`;
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

skillBars.forEach(bar => barObserver.observe(bar));

/* ===== コンタクトフォーム バリデーション ===== */
const form = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

function showError(fieldId, errorId, message) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(errorId);
  field.classList.add('error');
  error.textContent = message;
}

function clearError(fieldId, errorId) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(errorId);
  field.classList.remove('error');
  error.textContent = '';
}

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

form.addEventListener('submit', e => {
  e.preventDefault();
  formSuccess.textContent = '';

  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  let valid = true;

  // 名前
  clearError('name', 'nameError');
  if (!name) {
    showError('name', 'nameError', 'お名前を入力してください。');
    valid = false;
  }

  // メール
  clearError('email', 'emailError');
  if (!email) {
    showError('email', 'emailError', 'メールアドレスを入力してください。');
    valid = false;
  } else if (!validateEmail(email)) {
    showError('email', 'emailError', '有効なメールアドレスを入力してください。');
    valid = false;
  }

  // メッセージ
  clearError('message', 'messageError');
  if (!message) {
    showError('message', 'messageError', 'メッセージを入力してください。');
    valid = false;
  }

  if (valid) {
    form.reset();
    formSuccess.textContent = 'メッセージを送信しました。ありがとうございます！';
    setTimeout(() => { formSuccess.textContent = ''; }, 5000);
  }
});

// リアルタイムでエラーをクリア
['name', 'email', 'message'].forEach(id => {
  document.getElementById(id).addEventListener('input', () => {
    clearError(id, `${id}Error`);
  });
});
