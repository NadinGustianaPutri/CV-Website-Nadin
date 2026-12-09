/**
 * NADIN GUSTIANA PUTRI — PERSONAL DIGITAL CV
 * Vanilla JavaScript Interactivity
 */

document.addEventListener('DOMContentLoaded', () => {
  const siteHeader = document.querySelector('.site-header');
  const scrollProgress = document.getElementById('scrollProgress');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const desktopNavLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyEmailText = document.getElementById('copyEmailText');
  const toastNotification = document.getElementById('toastNotification');
  const toastMessage = document.getElementById('toastMessage');

  // Skills Toggle Elements
  const skillsToggleButtons = document.querySelectorAll('.skills-toggle-btn');

  // Project Detail Modal Elements
  const projectModal = document.getElementById('projectModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalActions = document.getElementById('modalActions');
  const detailButtons = document.querySelectorAll('.project-detail-btn');

  let lastFocusedElement = null;
  let toastTimer = null;
  let copyResetTimer = null;

  // Project data matching CV content verbatim
  const projectsData = [
    {
      category: 'Product Management',
      categoryClass: 'cat-lavender',
      title: 'Smart Lamp Berbasis IoT',
      desc: 'Smart Lamp merupakan proyek berbasis Internet of Things (IoT) yang dirancang untuk mengontrol lampu secara otomatis menggunakan sensor Phototransistor dan PIR. ESP32 berfungsi sebagai pusat kendali yang mengatur lampu melalui relay berdasarkan kondisi pencahayaan dan deteksi gerakan. Sistem ini juga dilengkapi pemantauan status lampu melalui website secara real-time.',
      role: 'Product Management, bertanggung jawab pada aspek perencanaan dan pengelolaan kebutuhan proyek.',
      youtube: null,
    },
    {
      category: 'Team Project',
      categoryClass: 'cat-pink',
      title: 'Perancangan Topologi Jaringan Internet Lab Telkom Timur',
      desc: 'Perancangan jaringan antar gedung GKS dan Lab Telkom Timur menggunakan Cisco Packet Tracer, meliputi penyusunan topologi, konfigurasi perangkat, serta penyusunan proposal proyek.',
      role: 'Anggota tim perancangan dan penyusunan proposal.',
      youtube: null,
    },
    {
      category: 'Team Project',
      categoryClass: 'cat-lilac',
      title: 'Network Troubleshooting',
      desc: 'Pembelajaran dan simulasi analisis gangguan jaringan komputer menggunakan Cisco Packet Tracer berdasarkan materi CCNA.',
      role: 'Anggota tim, terlibat dalam analisis, simulasi, dan penyusunan laporan bersama.',
      youtube: null,
    },
    {
      category: 'Broadcasting',
      categoryClass: 'cat-pink',
      title: 'Produksi Film Pendek – Belum Tenang',
      desc: 'Produksi film pendek bergenre horor dan misteri melalui proses penulisan naskah hingga produksi film.',
      role: 'Penulis naskah dan pemeran utama.',
      youtube: 'https://youtu.be/PTPcgrcXw-w',
    },
    {
      category: 'IoT Project',
      categoryClass: 'cat-lavender',
      title: 'Sistem Pemantauan Kenaikan Debit Air Berbasis Mikrokontroler',
      desc: 'Perancangan proposal sistem pemantauan kenaikan debit air berbasis mikrokontroler untuk mendukung deteksi dini potensi banjir.',
      role: 'Penulis proposal dan terlibat dalam pengadaan kebutuhan alat proyek.',
      youtube: null,
    },
  ];

  // =========================================================================
  // 1. Mobile Hamburger Menu
  // =========================================================================
  function setMobileMenuOpen(isOpen) {
    if (!hamburgerBtn || !mobileDrawer) return;
    hamburgerBtn.classList.toggle('is-open', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    hamburgerBtn.setAttribute(
      'aria-label',
      isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
    );
    mobileDrawer.hidden = !isOpen;
  }

  if (hamburgerBtn && mobileDrawer) {
    hamburgerBtn.addEventListener('click', () => {
      const currentlyOpen = !mobileDrawer.hidden;
      setMobileMenuOpen(!currentlyOpen);
    });

    mobileNavLinks.forEach((link) => {
      link.addEventListener('click', () => {
        setMobileMenuOpen(false);
      });
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1024 && !mobileDrawer.hidden) {
        setMobileMenuOpen(false);
      }
    });
  }

  // =========================================================================
  // 2. Smooth Scroll for In-Page Navigation & CTA Links
  // =========================================================================
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();
      const headerHeight = siteHeader ? siteHeader.offsetHeight : 76;
      const targetY =
        targetEl.getBoundingClientRect().top + window.scrollY - headerHeight - 12;

      window.scrollTo({
        top: Math.max(0, targetY),
        behavior: 'smooth',
      });
    });
  });

  // =========================================================================
  // 3. Scroll State: Progress Bar, Sticky Header, Back-to-Top, Active Nav
  // =========================================================================
  function updateScrollState() {
    const scrollY = window.scrollY;
    const headerOffset = siteHeader ? siteHeader.offsetHeight + 48 : 124;
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;

    if (scrollProgress) {
      const progressPct = maxScroll > 0 ? Math.min(100, (scrollY / maxScroll) * 100) : 0;
      scrollProgress.style.width = `${progressPct}%`;
    }

    if (siteHeader) {
      siteHeader.classList.toggle('scrolled', scrollY > 12);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollY > 360);
    }

    let currentSectionId = sections.length > 0 ? sections[0].id : '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - headerOffset;
      if (scrollY >= sectionTop) {
        currentSectionId = section.id;
      }
    });

    if (maxScroll > 0 && scrollY >= maxScroll - 24) {
      const lastSection = sections[sections.length - 1];
      if (lastSection) {
        currentSectionId = lastSection.id;
      }
    }

    desktopNavLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${currentSectionId}`);
    });

    mobileNavLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${currentSectionId}`);
    });
  }

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();

  // =========================================================================
  // 4. Back to Top Button
  // =========================================================================
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    });
  }

  // =========================================================================
  // 5. Lightweight Section & Card Reveal Animations
  // =========================================================================
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // =========================================================================
  // 6. Interactive Skills Expand / Collapse
  // =========================================================================
  skillsToggleButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const card = button.closest('[data-skills-card]');
      const panelId = button.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      const labelEl = button.querySelector('.skills-toggle-label');
      if (!card || !panel) return;

      const isCurrentlyOpen = card.classList.contains('is-open');
      const nextOpen = !isCurrentlyOpen;

      card.classList.toggle('is-open', nextOpen);
      button.setAttribute('aria-expanded', String(nextOpen));
      panel.setAttribute('aria-hidden', String(!nextOpen));

      if (labelEl) {
        labelEl.textContent = nextOpen ? 'Tutup Skills' : 'Lihat Skills';
      }
    });
  });

  // =========================================================================
  // 7. Interactive Project Detail Modal
  // =========================================================================
  function createModalTextSection(headingText, bodyText, boxClass) {
    const section = document.createElement('div');
    section.className = 'modal-section';

    const heading = document.createElement('h4');
    heading.textContent = headingText;
    section.appendChild(heading);

    const p = document.createElement('p');
    p.textContent = bodyText;

    if (boxClass) {
      const box = document.createElement('div');
      box.className = boxClass;
      box.appendChild(p);
      section.appendChild(box);
    } else {
      section.appendChild(p);
    }

    return section;
  }

  function createModalListSection(headingText, items, ordered) {
    const section = document.createElement('div');
    section.className = 'modal-section';

    const heading = document.createElement('h4');
    heading.textContent = headingText;
    section.appendChild(heading);

    const list = document.createElement(ordered ? 'ol' : 'ul');
    list.className = ordered ? 'modal-ordered-list' : 'modal-list';

    items.forEach((itemText) => {
      const li = document.createElement('li');
      li.textContent = itemText;
      list.appendChild(li);
    });

    section.appendChild(list);
    return section;
  }

  function openProjectModal(index) {
    const project = projectsData[index];
    if (!project || !projectModal || !modalBody) return;

    lastFocusedElement = document.activeElement;

    modalCategory.textContent = project.category;
    modalCategory.className = `project-category ${project.categoryClass}`;
    modalTitle.textContent = project.title;

    modalBody.innerHTML = '';

    if (project.about) {
      modalBody.appendChild(
        createModalTextSection('Deskripsi Proyek', project.desc, 'modal-summary-box')
      );
      modalBody.appendChild(
        createModalTextSection('Tentang Proyek', project.about)
      );
      if (project.components && project.components.length > 0) {
        modalBody.appendChild(
          createModalListSection('Komponen yang Digunakan', project.components, false)
        );
      }
      if (project.features && project.features.length > 0) {
        modalBody.appendChild(
          createModalListSection('Fitur Utama', project.features, true)
        );
      }
      if (project.howItWorks) {
        modalBody.appendChild(
          createModalTextSection('Cara Kerja Sistem', project.howItWorks)
        );
      }
      modalBody.appendChild(
        createModalTextSection('Peran Saya', project.role, 'modal-role-box')
      );
    } else {
      modalBody.appendChild(
        createModalTextSection('Deskripsi Proyek', project.desc)
      );
      modalBody.appendChild(
        createModalTextSection('Peran', project.role)
      );
    }

    const modalCard = projectModal.querySelector('.modal-card');
    if (modalCard) {
      modalCard.scrollTop = 0;
    }

    modalActions.innerHTML = '';
    if (project.youtube) {
      const ytLink = document.createElement('a');
      ytLink.href = project.youtube;
      ytLink.target = '_blank';
      ytLink.rel = 'noopener noreferrer';
      ytLink.className = 'btn btn-primary';
      ytLink.innerHTML =
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg><span>Tonton Film</span>';
      modalActions.appendChild(ytLink);
    }

    const closeBtnAction = document.createElement('button');
    closeBtnAction.type = 'button';
    closeBtnAction.className = 'btn btn-outline';
    closeBtnAction.textContent = 'Tutup Detail';
    closeBtnAction.addEventListener('click', closeProjectModal);
    modalActions.appendChild(closeBtnAction);

    projectModal.hidden = false;
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      projectModal.classList.add('is-open');
    });

    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!projectModal || projectModal.hidden) return;
    projectModal.classList.remove('is-open');
    document.body.style.overflow = '';

    setTimeout(() => {
      if (!projectModal.classList.contains('is-open')) {
        projectModal.hidden = true;
        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
          lastFocusedElement.focus();
        }
      }
    }, 240);
  }

  detailButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-project'));
      openProjectModal(idx);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectModal);
  }

  if (projectModal) {
    projectModal.addEventListener('click', (event) => {
      if (event.target === projectModal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (projectModal && !projectModal.hidden) {
        closeProjectModal();
      }
      if (mobileDrawer && !mobileDrawer.hidden) {
        setMobileMenuOpen(false);
      }
    }
  });

  // =========================================================================
  // 8. Toast Notification & Copy Email Helper
  // =========================================================================
  function showToast(message) {
    if (!toastNotification || !toastMessage) return;
    toastMessage.textContent = message;
    toastNotification.hidden = false;

    if (toastTimer) clearTimeout(toastTimer);

    requestAnimationFrame(() => {
      toastNotification.classList.add('is-visible');
    });

    toastTimer = setTimeout(() => {
      toastNotification.classList.remove('is-visible');
      setTimeout(() => {
        if (!toastNotification.classList.contains('is-visible')) {
          toastNotification.hidden = true;
        }
      }, 260);
    }, 2800);
  }

  function fallbackCopyText(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  }

  if (copyEmailBtn && copyEmailText) {
    const emailAddress = 'putrinadd19@gmail.com';
    copyEmailBtn.addEventListener('click', async () => {
      let copied = false;
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        try {
          await navigator.clipboard.writeText(emailAddress);
          copied = true;
        } catch (_err) {
          copied = fallbackCopyText(emailAddress);
        }
      } else {
        copied = fallbackCopyText(emailAddress);
      }

      if (copied) {
        copyEmailText.textContent = 'Email Tersalin ✓';
        showToast(`Email ${emailAddress} berhasil disalin!`);
        if (copyResetTimer) clearTimeout(copyResetTimer);
        copyResetTimer = setTimeout(() => {
          copyEmailText.textContent = 'Salin Email';
        }, 2400);
      } else {
        showToast(`Silakan salin email secara manual: ${emailAddress}`);
      }
    });
  }

  // =========================================================================
  // 9. Download CV Feedback Toast
  // =========================================================================
  const downloadCvBtn = document.getElementById('downloadCvBtn');
  if (downloadCvBtn) {
    downloadCvBtn.addEventListener('click', () => {
      showToast('Mengunduh CV_Nadin_Gustiana_Putri.pdf...');
    });
  }
});
