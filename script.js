document.addEventListener('DOMContentLoaded', () => {
  // Intersection Observer for scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
  });

  // Smooth scroll for nav links
  document.querySelectorAll('.nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });

  // Parallax effect for cards
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)`;
    });
  });

  // Project Data
  const projectData = {
    geunlog: {
      title: "근로그 - 운동 계획 공유 서비스",
      tech: "Java, Spring Boot, MySQL, React, AWS (EC2, RDS, S3)",
      role: "백엔드 개발 (팀 프로젝트 / 프론트4, 백엔드3)",
      summary: "운동을 쉽게 시작하고 꾸준히 하고 싶은 사람들을 위해 기획된 서비스로, 루틴 관리와 성취감 공유에 집중했습니다.",
      previews: ["image/gunlog1.jpg", "image/gunlog2.jpg"],
      technical: ["image/gunlog_erd.jpg", "image/gunlog_stack.jpg"],
      features: [
        "운동 계획 및 진행 API 개발 및 효율적인 DB ERD 설계",
        "Github Actions & AWS CodeDeploy를 활용한 CI/CD 무중단 배포 환경 구축",
        "REST Docs를 통한 API 문서화로 프론트엔드와 최적의 협업 수행"
      ],
      problems: [
        {
          title: "N+1 문제 개선",
          issue: "연관 데이터 조회 시 데이터 개수만큼 추가 쿼리가 발생하는 성능 저하 발생",
          solution: "Fetch Mode를 지연 로딩으로 설정하고, Entity Graph를 활용하여 필요한 데이터만 최적화하여 조회"
        },
        {
          title: "CI/CD 보안 관리",
          issue: "자동 배포 시 DB 설정 정보 등 민감 자원을 보안상 공유할 수 없는 문제",
          solution: "Github Actions Secrets 시스템을 활용하여 설정 파라미터를 안전하게 주입"
        },
        {
          title: "동적 쿼리 고도화",
          issue: "Native Query 사용 시 동적 조건 처리가 어렵고 속도 구현에 한계",
          solution: "QueryDSL 환경 설정을 추가하여 타입 안정성 확보 및 동적 조건 검색 기능 고도화"
        }
      ]
    },
    soldout: {
      title: "솔드아웃 - 한정판 거래 플랫폼 클론",
      tech: "Java, Spring Boot, JDBC, MySQL, AWS (EC2, RDS)",
      role: "백엔드 개발 (팀 프로젝트 / 백엔드 2명, iOS 1명)",
      summary: "실제 솔드아웃 서비스의 비즈니스 로직을 분석하여 구매, 판매, 입찰 등의 핵심 프로세스를 객체지향적으로 설계하고 구현했습니다.",
      previews: ["image/soldout.jpg"],
      technical: ["image/soldout_erd.jpg"],
      features: [
        "구매, 입찰(Bidding), 거래 상태 관리 핵심 API 구축",
        "JDBC를 활용한 직접적인 데이터 핸들링 및 트랜잭션 보장 설계",
        "AWS 환경에서 실제 서비스 가능 수준의 인프라 구축 및 운영"
      ]
    }
  };

  // Modal Control
  const modal = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.querySelector('.modal-close');

  if (modal && modalBody && modalClose) {
    const openModal = (projectId) => {
      const data = projectData[projectId];
      if (!data) return;

      // Helper for image sections
      const renderImages = (images, title) => {
        if (!images || images.length === 0) return '';
        return `
          <div class="modal-section wide">
            <h4>${title}</h4>
            <div class="modal-gallery">
              ${images.map(img => `<img src="${img}" alt="${data.title}">`).join('')}
            </div>
          </div>
        `;
      };

      const screenshotsHtml = renderImages(data.previews, 'Service Screenshots');
      const technicalHtml = renderImages(data.technical, 'Architecture & Technical Diagrams');

      let problemsHtml = '';
      if (data.problems) {
        problemsHtml = `
          <div class="modal-section wide">
            <h4>Technical Problem Solving</h4>
            <div class="problem-grid">
              ${data.problems.map(p => `
                <div class="problem-card">
                  <h5>${p.title}</h5>
                  <p><strong>Problem:</strong> ${p.issue}</p>
                  <p><strong>Solution:</strong> ${p.solution}</p>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }

      modalBody.innerHTML = `
        <div class="modal-header">
          <div class="pill">${data.role}</div>
          <h2>${data.title}</h2>
          <p class="lede">${data.summary}</p>
        </div>
        
        <div class="modal-grid">
          <div class="modal-section">
            <h4>Key Features</h4>
            <ul>
              ${data.features.map(f => `<li>${f}</li>`).join('')}
            </ul>
          </div>
          <div class="modal-section">
            <h4>Technical Stack</h4>
            <p style="color: var(--text-dim); font-family: var(--font-mono); font-size: 0.9rem;">${data.tech}</p>
          </div>
        </div>

        ${screenshotsHtml}
        ${technicalHtml}
        ${problemsHtml}
      `;

      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
      // Reset scroll position
      const content = modal.querySelector('.modal-content');
      if (content) content.scrollTop = 0;
    };

    const closeModal = () => {
      modal.classList.remove('active');
      document.body.style.overflow = 'auto';
    };

    document.querySelectorAll('.card[data-project]').forEach(card => {
      card.addEventListener('click', () => {
        openModal(card.dataset.project);
      });
    });

    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
});
