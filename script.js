/**
 * SkyGuard Professional Presentation Controller (12-Slide Edition)
 * Plain Vanilla JavaScript + GSAP (cdnjs)
 * 16:9 Responsive Scaling, Full Keyboard & Button Navigation,
 * GSAP Animated Transitions, Embedded YouTube Video Showcase,
 * Bar Chart Growth & Number Counters, Speaker Notes Drawer ('N'), Clean PDF Export ('P').
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- DOM Elements ---
  const slidesStage = document.getElementById('slides-stage');
  const slides = Array.from(document.querySelectorAll('.slide'));
  const totalSlides = slides.length;
  const progressBar = document.getElementById('progress-bar');
  const currentSlideIndicator = document.getElementById('current-slide');
  const totalSlideIndicator = document.getElementById('total-slides');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const notesBtn = document.getElementById('notes-btn');
  const printBtn = document.getElementById('print-btn');
  const fullscreenBtn = document.getElementById('fullscreen-btn');
  const notesModal = document.getElementById('speaker-notes-modal');
  const notesSlideTitle = document.getElementById('notes-slide-title');
  const notesContent = document.getElementById('notes-content');
  const closeNotesBtn = document.getElementById('close-notes-btn');
  const teamMembersElem = document.getElementById('team-members');

  let currentSlideIndex = 0;
  let isAnimating = false;

  // --- Speaker Notes Data (2 crisp pitch sentences per slide for the exam jury) ---
  const speakerNotesData = [
    {
      title: "Slide 1: SkyGuard Project Cover",
      notes: "Welcome, members of the jury. Today we present SkyGuard, an innovative autonomous security drone engineered to transform commercial perimeter surveillance for businesses and farms."
    },
    {
      title: "Slide 2: Presentation Plan",
      notes: "Our presentation is structured into three core parts: first, the technical concept and live demonstrations; second, our commercial study and financial projections; and third, our balanced initial financing plan and strategic conclusion."
    },
    {
      title: "Slide 3: Part I · What is SkyGuard?",
      notes: "SkyGuard is a compact autonomous quadcopter that patrols programmed routes, audits vulnerable perimeters, and instantly streams verified video alerts to a mobile app without requiring an on-site pilot."
    },
    {
      title: "Slide 4: Part I · The Security Problem",
      notes: "Businesses in warehouses and farms suffer recurring intrusion losses. Fixed CCTV leaves obvious blind spots, while private human guards cost over 1,500 dinars per month and suffer from night fatigue."
    },
    {
      title: "Slide 5: Part I · The Market Need",
      notes: "Commercial operators need affordable mobile surveillance that eliminates blind spots and provides immediate verified video proof to resolve alarms within seconds."
    },
    {
      title: "Slide 6: Part I · Turnkey Kit & Live Indoor Demo",
      notes: "SkyGuard is delivered as an all-in-one ecosystem: an autonomous drone with optical night vision, an automated weatherproof charging ground station, and an intuitive smartphone application. The indoor video shows autonomous recon in action streaming live to the mobile app."
    },
    {
      title: "Slide 7: Part I · Innovation & Added Value",
      notes: "Our core innovation lies in automated pilotless patrols and AI motion detection. As a locally assembled Tunisian solution, we offer a system five times cheaper than foreign imports with dedicated local support."
    },
    {
      title: "Slide 8: Part I · Live Autonomous Flight Demonstration",
      notes: "This demonstration highlights our full outdoor operational mission sequence: automated takeoff from the charging pad, waypoint perimeter inspection, AI intrusion detection, and autonomous precision docking."
    },
    {
      title: "Slide 9: Part II · Target B2B Customer Segments",
      notes: "We target three priority B2B segments suffering direct security losses: logistics warehouses, large agricultural farms, and sensitive commercial facilities like construction sites and factories."
    },
    {
      title: "Slide 10: Part II · Phased Geographic Rollout",
      notes: "Our commercial expansion is phased strategically: launching in Greater Tunis in Year 1, expanding to Sousse and the Sahel in Year 2, and scaling to the Sfax industrial hub in Year 3."
    },
    {
      title: "Slide 11: Part II · Competition Benchmark",
      notes: "Compared to expensive imported drones, static CCTV cameras, and costly human guards, SkyGuard delivers mobile aerial coverage at an accessible price with local technical support."
    },
    {
      title: "Slide 12: Part II · Strategic Positioning",
      notes: "Our positioning statement is clear: Affordable mobile surveillance, installed and supported locally. This gives Tunisian enterprises access to high-tech security at a reasonable cost."
    },
    {
      title: "Slide 13: Part II · Marketing Mix (4P Strategy)",
      notes: "Our 4P strategy combines an accessible 3,800 dinar hardware kit with high-margin recurring SaaS subscriptions of 120 dinars per month, sold through live twilight demonstrations and installer partnerships."
    },
    {
      title: "Slide 14: Part II · 3-Year Forecast Revenue (TND)",
      notes: "Our financial projections anticipate sales scaling from 40 kits in Year 1 to 160 units in Year 3, driving total annual revenue from 180,800 dinars to 910,400 dinars."
    },
    {
      title: "Slide 15: Part II · Revenue Trajectory & Scalability",
      notes: "As our active subscriber base grows to 210 clients, monthly subscriptions contribute one third of total turnover by Year 3, creating resilient recurring cash flow and high operating margins."
    },
    {
      title: "Slide 16: Part III · Balanced Uses and Resources (TND)",
      notes: "Our startup financing requirement of 150,000 dinars is strictly balanced, covering prototype tests, assembly equipment, initial stock of 20 kits, setup costs, and a three-month cash runway."
    },
    {
      title: "Slide 17: Part III · Financing Structure & Equilibrium",
      notes: "Our capital structure is sound: 33% founder equity, 40% five-year bank credit, and 27% in innovation grants and incubator honour loans, ensuring strong financial equilibrium."
    },
    {
      title: "Slide 18: Part III · Immediate Strategic Milestones",
      notes: "Our immediate roadmap includes field-validating our offer with a survey of 30 target companies, completing nocturnal prototype trials, and launching commercial sales in Greater Tunis."
    },
    {
      title: "Slide 19: Conclusion & Strategic Vision",
      notes: "SkyGuard delivers a fully integrated autonomous security ecosystem at an accessible 3,800 TND kit price with 120 TND monthly subscriptions, reaching 910,400 TND in Year 3 revenue with a balanced 150,000 TND financing plan."
    },
    {
      title: "Slide 20: Thank You",
      notes: "Thank you for your attention. SkyGuard represents a commercially viable, locally assembled autonomous security solution. The team is now ready to answer any questions from the jury."
    }
  ];

  // --- Zoom & Pan State ---
  let zoomLevel = 1.0;
  const minZoom = 0.5;
  const maxZoom = 2.5;
  const zoomStep = 0.15;
  let panX = 0;
  let panY = 0;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let toastTimer = null;

  const presentationViewport = document.getElementById('presentation-viewport');
  const zoomInBtn = document.getElementById('zoom-in-btn');
  const zoomOutBtn = document.getElementById('zoom-out-btn');
  const zoomResetBtn = document.getElementById('zoom-reset-btn');
  const zoomLevelText = document.getElementById('zoom-level-text');
  const zoomToast = document.getElementById('zoom-toast');
  const zoomToastMsg = document.getElementById('zoom-toast-msg');

  // --- 1. Responsive 16:9 Scaling & Zoom Logic ---
  function updateScale() {
    if (!slidesStage) return;
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    
    // Base presentation canvas: 1920 x 1080
    const baseWidth = 1920;
    const baseHeight = 1080;
    
    const baseScale = Math.min(windowWidth / baseWidth, windowHeight / baseHeight);
    const effectiveScale = baseScale * zoomLevel;
    
    // If zoom is default or lower, keep centered
    if (zoomLevel <= 1.0) {
      panX = 0;
      panY = 0;
    }
    
    // Center and scale stage perfectly preserving 16:9 aspect ratio + pan offset
    slidesStage.style.transform = `translate(calc(-50% + ${panX}px), calc(-50% + ${panY}px)) scale(${effectiveScale})`;
    slidesStage.style.left = '50%';
    slidesStage.style.top = '50%';

    // Update UI indicator
    if (zoomLevelText) {
      zoomLevelText.textContent = `${Math.round(zoomLevel * 100)}%`;
    }

    // Toggle cursor class on body
    if (zoomLevel > 1.0) {
      document.body.classList.add('is-zoomed');
    } else {
      document.body.classList.remove('is-zoomed');
    }
  }

  function showZoomToast(message) {
    if (!zoomToast || !zoomToastMsg) return;
    zoomToastMsg.textContent = message || `Zoom: ${Math.round(zoomLevel * 100)}%`;
    zoomToast.classList.remove('zoom-toast-hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      zoomToast.classList.add('zoom-toast-hidden');
    }, 1600);
  }

  function setZoom(newZoom, showFeedback = true) {
    const clamped = Math.max(minZoom, Math.min(maxZoom, Math.round(newZoom * 100) / 100));
    if (clamped === zoomLevel && zoomLevel !== 1.0) return;
    zoomLevel = clamped;
    if (zoomLevel <= 1.0) {
      panX = 0;
      panY = 0;
    }
    updateScale();
    if (showFeedback) {
      showZoomToast(`Zoom: ${Math.round(zoomLevel * 100)}%`);
    }
  }

  function zoomIn() {
    setZoom(zoomLevel + zoomStep);
  }

  function zoomOut() {
    setZoom(zoomLevel - zoomStep);
  }

  function resetZoom() {
    zoomLevel = 1.0;
    panX = 0;
    panY = 0;
    updateScale();
    showZoomToast('Zoom reset: 100%');
  }

  window.addEventListener('resize', updateScale);
  window.addEventListener('orientationchange', updateScale);
  updateScale();

  // --- 2. Slide Navigation Logic ---
  function goToSlide(targetIndex, direction = 'next') {
    if (targetIndex < 0 || targetIndex >= totalSlides || targetIndex === currentSlideIndex) {
      return;
    }

    const prevSlide = slides[currentSlideIndex];
    const nextSlide = slides[targetIndex];

    // Pause any playing videos when navigating away
    const prevVideos = prevSlide.querySelectorAll('video');
    prevVideos.forEach(v => v.pause());

    // Reset zoom when navigating between slides
    if (zoomLevel !== 1.0) {
      zoomLevel = 1.0;
      panX = 0;
      panY = 0;
      updateScale();
    }

    isAnimating = true;

    // Update active class
    prevSlide.classList.remove('active-slide');
    nextSlide.classList.add('active-slide');

    // Update Indicators
    currentSlideIndex = targetIndex;
    if (currentSlideIndicator) currentSlideIndicator.textContent = currentSlideIndex + 1;
    if (progressBar) {
      const progressPercent = ((currentSlideIndex + 1) / totalSlides) * 100;
      progressBar.style.width = `${progressPercent}%`;
    }

    // Update speaker notes display if modal is open
    updateSpeakerNotes();

    // Trigger GSAP entrance animation on the new slide
    animateSlideIn(nextSlide, targetIndex);
  }

  function animateSlideIn(slideElement, index) {
    const animElements = slideElement.querySelectorAll('.anim-elem');

    if (window.gsap) {
      // Smooth fade-in of slide container
      gsap.fromTo(slideElement, 
        { opacity: 0 }, 
        { opacity: 1, duration: 0.35, ease: 'power2.out' }
      );

      // Staggered slide-in of cards and headings
      if (animElements.length > 0) {
        gsap.fromTo(animElements, 
          { opacity: 0, y: 30 }, 
          { 
            opacity: 1, 
            y: 0, 
            duration: 0.55, 
            stagger: 0.08, 
            ease: 'power3.out',
            onComplete: () => { isAnimating = false; }
          }
        );
      } else {
        isAnimating = false;
      }

      // Slide 1: Drone Entry Fly-in
      const drone = slideElement.querySelector('#hero-drone');
      if (drone) {
        gsap.fromTo(drone, 
          { opacity: 0, scale: 0.85, y: -35 }, 
          { opacity: 1, scale: 1, y: 0, duration: 1.0, ease: 'back.out(1.5)' }
        );
      }

      // Universal Video Autoplay for any video slide
      const currentVideo = slideElement.querySelector('video');
      if (currentVideo) {
        currentVideo.play().catch(err => {
          console.log('Video autoplay handled:', err);
        });
      }

      // Universal Bar Chart Animation: trigger whenever entering a slide with .bar-fill
      if (slideElement.querySelector('.bar-fill')) {
        animateSlide10Chart(slideElement);
      }
    } else {
      // Fallback if GSAP is unavailable
      animElements.forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      isAnimating = false;
      if (slideElement.querySelector('.bar-fill')) animateSlide10Chart(slideElement);
    }
  }

  // --- 3. Slide 10: Animated Bar Chart & Number Counters ---
  function animateSlide10Chart(slideElement) {
    const bars = slideElement.querySelectorAll('.bar-fill');
    const counters = slideElement.querySelectorAll('.counter');

    // Animate Bars Growing Upwards
    bars.forEach((bar, i) => {
      const targetHeight = bar.getAttribute('data-height') || '50%';
      bar.style.height = '0%';
      
      setTimeout(() => {
        bar.style.height = targetHeight;
      }, 150 + i * 180);
    });

    // Animate Number Counters counting up to exact figures
    counters.forEach(counter => {
      const targetVal = parseInt(counter.getAttribute('data-target'), 10) || 0;
      const duration = 1200; // ms
      const startTime = performance.now();

      function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentVal = Math.round(targetVal * easeOut);
        
        counter.textContent = currentVal.toLocaleString('en-US');

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = targetVal.toLocaleString('en-US');
        }
      }

      requestAnimationFrame(updateCounter);
    });
  }

  // --- 4. Speaker Notes Logic ('N') ---
  function updateSpeakerNotes() {
    const data = speakerNotesData[currentSlideIndex];
    if (data && notesSlideTitle && notesContent) {
      notesSlideTitle.textContent = data.title;
      notesContent.textContent = data.notes;
    }
  }

  function toggleSpeakerNotes() {
    if (!notesModal) return;
    const isHidden = notesModal.classList.contains('notes-hidden');
    if (isHidden) {
      updateSpeakerNotes();
      notesModal.classList.remove('notes-hidden');
      notesModal.setAttribute('aria-hidden', 'false');
    } else {
      notesModal.classList.add('notes-hidden');
      notesModal.setAttribute('aria-hidden', 'true');
    }
  }

  // --- 5. Fullscreen Toggle ('F') ---
  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.warn(`Fullscreen error: ${err.message}`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  }

  // --- 6. Print / PDF Export ('P' or Ctrl+P) ---
  function triggerPrint() {
    // Ensure notes drawer is closed before printing
    if (notesModal) notesModal.classList.add('notes-hidden');
    
    // Ensure chart bars are displayed at full height
    const bars = document.querySelectorAll('.bar-fill');
    bars.forEach(bar => {
      bar.style.height = bar.getAttribute('data-height') || '100%';
    });

    // Set counter values to targets
    const counters = document.querySelectorAll('.counter');
    counters.forEach(c => {
      const targetVal = parseInt(c.getAttribute('data-target'), 10) || 0;
      c.textContent = targetVal.toLocaleString('en-US');
    });

    window.print();
  }

  // --- 7. Event Listeners (Keyboard, Buttons, Touch) ---

  // Button clicks
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(currentSlideIndex - 1, 'prev');
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goToSlide(currentSlideIndex + 1, 'next');
    });
  }

  if (notesBtn) {
    notesBtn.addEventListener('click', toggleSpeakerNotes);
  }

  if (closeNotesBtn) {
    closeNotesBtn.addEventListener('click', () => {
      if (notesModal) notesModal.classList.add('notes-hidden');
    });
  }

  if (printBtn) {
    printBtn.addEventListener('click', triggerPrint);
  }

  if (fullscreenBtn) {
    fullscreenBtn.addEventListener('click', toggleFullscreen);
  }

  // Zoom Button Listeners
  if (zoomInBtn) {
    zoomInBtn.addEventListener('click', zoomIn);
  }

  if (zoomOutBtn) {
    zoomOutBtn.addEventListener('click', zoomOut);
  }

  if (zoomResetBtn) {
    zoomResetBtn.addEventListener('click', resetZoom);
  }

  // Ctrl + Mouse Wheel Zoom
  window.addEventListener('wheel', (e) => {
    if (e.ctrlKey) {
      e.preventDefault();
      if (e.deltaY < 0) {
        zoomIn();
      } else {
        zoomOut();
      }
    }
  }, { passive: false });

  // Panning by dragging when zoomed in
  if (presentationViewport) {
    presentationViewport.addEventListener('mousedown', (e) => {
      if (zoomLevel <= 1.0) return;
      if (e.target.closest('button, a, input, select, textarea, video, #nav-controls, #speaker-notes-modal')) {
        return;
      }
      isDragging = true;
      dragStartX = e.clientX - panX;
      dragStartY = e.clientY - panY;
      document.body.classList.add('is-dragging');
      e.preventDefault();
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      panX = e.clientX - dragStartX;
      panY = e.clientY - dragStartY;
      updateScale();
    });

    window.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        document.body.classList.remove('is-dragging');
      }
    });

    // Double-click canvas to toggle zoom
    presentationViewport.addEventListener('dblclick', (e) => {
      if (e.target.closest('button, a, input, select, textarea, video, #nav-controls, #speaker-notes-modal')) {
        return;
      }
      if (zoomLevel > 1.0) {
        resetZoom();
      } else {
        setZoom(1.5);
      }
    });
  }

  // Plan Card Interactive Click to jump directly to that section
  document.querySelectorAll('.plan-card, .plan-clean-card, .plan-diagram-item').forEach(card => {
    card.addEventListener('click', () => {
      const target = parseInt(card.getAttribute('data-target-slide'), 10);
      if (!isNaN(target)) {
        const slideIndex = target - 1;
        goToSlide(slideIndex, slideIndex > currentSlideIndex ? 'next' : 'prev');
      }
    });
  });

  // Keyboard Navigation
  window.addEventListener('keydown', (e) => {
    // Avoid interfering if user is editing text
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable) {
      return;
    }

    switch (e.key) {
      // Next Slide
      case 'ArrowRight':
      case 'ArrowDown':
      case ' ': // Spacebar
      case 'PageDown':
        e.preventDefault();
        goToSlide(currentSlideIndex + 1, 'next');
        break;

      // Previous Slide
      case 'ArrowLeft':
      case 'ArrowUp':
      case 'Backspace':
      case 'PageUp':
        e.preventDefault();
        goToSlide(currentSlideIndex - 1, 'prev');
        break;

      // First Slide
      case 'Home':
        e.preventDefault();
        goToSlide(0, 'prev');
        break;

      // Last Slide
      case 'End':
        e.preventDefault();
        goToSlide(totalSlides - 1, 'next');
        break;

      // Toggle Notes
      case 'n':
      case 'N':
        e.preventDefault();
        toggleSpeakerNotes();
        break;

      // Export Clean PDF / Print
      case 'p':
      case 'P':
        if (!e.ctrlKey && !e.metaKey) {
          e.preventDefault();
          triggerPrint();
        }
        break;

      // Fullscreen
      case 'f':
      case 'F':
        e.preventDefault();
        toggleFullscreen();
        break;

      // Zoom In (+ or = or NumpadAdd)
      case '+':
      case '=':
      case 'Add':
        e.preventDefault();
        zoomIn();
        break;

      // Zoom Out (- or _ or NumpadSubtract)
      case '-':
      case '_':
      case 'Subtract':
        e.preventDefault();
        zoomOut();
        break;

      // Reset Zoom (0 or r or R)
      case '0':
      case 'r':
      case 'R':
        e.preventDefault();
        resetZoom();
        break;

      // Escape closes notes / resets zoom
      case 'Escape':
        if (notesModal && !notesModal.classList.contains('notes-hidden')) {
          notesModal.classList.add('notes-hidden');
        } else if (zoomLevel > 1.0) {
          resetZoom();
        }
        break;
    }
  });

  // Team Member Name Customization on Click
  if (teamMembersElem) {
    // Check saved name in localStorage
    const savedTeam = localStorage.getItem('skyguard_team_names');
    if (savedTeam) {
      teamMembersElem.textContent = savedTeam;
    }

    teamMembersElem.addEventListener('click', () => {
      const currentText = teamMembersElem.textContent.trim();
      const newName = prompt('Enter group members names:', currentText);
      if (newName !== null && newName.trim() !== '') {
        teamMembersElem.textContent = newName.trim();
        localStorage.setItem('skyguard_team_names', newName.trim());
      }
    });
  }

  // Initial animation on first slide load
  animateSlideIn(slides[0], 0);
  updateSpeakerNotes();
});
