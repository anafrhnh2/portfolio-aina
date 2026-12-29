import {
  Component,
  AfterViewInit,
  ElementRef,
  QueryList,
  ViewChildren,
  OnDestroy,
  HostListener,
} from '@angular/core';

interface ProjectStat {
  value: string;
  label: string;
}

interface ProjectAttachment {
  image: string;
  caption: string;
}

interface Project {
  title: string;
  role: string;
  shortDescription: string;
  coverImage: string;
  overview: string[];
  stats: ProjectStat[];
  whatIDid: string[];
  attachments: ProjectAttachment[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
}

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects implements AfterViewInit, OnDestroy {
  @ViewChildren('projectCard') projectCards!: QueryList<ElementRef>;
  private observer?: IntersectionObserver;

  sectionTitle = 'Projects';
  intro =
    'A few projects across web development, API integration, and quality assurance that I have built or contributed to.';

  selectedProject: Project | null = null;

  projects: Project[] = [
    {
      title: 'MyDigital ID Developer Portal',
      role: 'Developer & QA Practitioner',
      shortDescription:
        'Enterprise portal supporting SSO, e-Verify, and partner onboarding workflows for MyDigital ID.',
      coverImage: 'images/projects/mydigitalid-1.png',
      overview: [
        'MyDigital ID Developer Portal is the official hub for integrating, testing, and managing Single Sign-On (SSO) and related services for Malaysia\'s MyDigital ID ecosystem.',
      ],
      stats: [
        { value: '~224', label: 'manual test cases documented across MVP 1 and MVP 2' },
        { value: '2', label: 'interfaces developed (Admin & User views)' },
        { value: 'UAT', label: 'assisted client testing & observation reports' },
      ],
      whatIDid: [
        'Restrict sandbox and production application approvals, returns, rejections, and provisioning to Technical Manager admins only.',
        'Ensure both User and Admin receive email notifications for MyID Access application status updates and changes to sandbox and production URLs.',
        'Designed the Oracle Database table structure by determining the appropriate columns and data types, then integrated the database with the system\'s application logic and functionality.',
        'Used Postman to verify the API endpoints for MyID Access submission workflow and email notifications.',
        'Reviewed and sanitized backend API response payloads to prevent sensitive information leaks from appearing in client network responses.',
        'Manually designed and documented test cases, including test scenarios, test steps, and preconditions, covering 150 test cases for MVP 1 and 74 test cases for MVP 2.',
        'Run the test cases and report the bugs to the development team. Verify the bug fixes and retest the test cases.',
      ],
      attachments: [
        {
          image: 'images/projects/appForm.png',
          caption: 'MyID Access submission form (User view)',
        },
        {
          image: 'images/projects/admin.png',
          caption: 'MyID Access application form in Admin view. (Dummy URL)',
        },
        {
          image: 'images/projects/commit.jpg',
          caption: 'Several commits made.',
        },
        {
          image: 'images/projects/testcase.png',
          caption: 'Manual test cases examples.',
        },
      ],
      techStack: ['Vue.js / Nuxt', 'Oracle DB', 'Clickup','REST APIs', 'Postman','Gitlab CI/CD'],
    },
    {
      title: 'FONKA',
      role: 'Final-Year Project & Innovation Showcase',
      shortDescription:
        'A web-based interactive phonics learning system in Bahasa Melayu designed to support early literacy.',
      coverImage: 'images/projects/fonka-2.png',
      overview: [
        'FONKA is an interactive web application built to help young learners practice Bahasa Melayu phonics through engaging, structured activities.',
        'Developed as a Final-Year Project and showcased at a university innovation competition, validated through black-box functional testing.',
        'NOTE: This project is more focused on Desktop/Table view, and may not be fully responsive on mobile devices.'
      ],
     stats: [
        { value: 'Solo Developer', label: 'independently developed the entire application' },
        { value: 'Full-Stack', label: 'handled frontend and backend development' },
        { value: 'Speech API', label: 'integrated speech recognition for pronunciation feedback' },
        { value: 'Black-Box Testing', label: 'validated system functionality through testing' },
      ],
    whatIDid: [
      'Designed and independently developed the web application using Laravel PHP and Blade templating.',
      'Integrated Microsoft Speech Recognition API to provide real-time pronunciation feedback in reading modules.',
      'Designed interactive phonics activities and structured learning progression for early Bahasa Melayu literacy.',
      'Recorded and processed audio samples for phonics activities to ensure clear and accurate pronunciation.',
      'Prepared Software Requirements Specification (SRS) and Software Design Document (SDD), covering system architecture, database design, and user interface specifications.',
    ],
      attachments: [
        {
          image: 'images/projects/fonka-3.png',
          caption: 'Reading module with real-time pronunciation feedback using MS Speech Recognition API',
        },
        {
          image: 'images/projects/fonka-5.png',
          caption: 'One of interactive phonics activities',
        },
        {
          image: 'images/projects/fonka-6.png',
          caption: 'Parents page to monitor child\'s progress and performance in phonics activities',
        },
        {
          image: 'images/projects/fonka-8.png',
          caption: 'Admin dashboard for managing avatars and learning content in the system',
        },
        {
          image: 'images/projects/usecase.png',
          caption: 'Use case diagram for the FONKA system',
        },
        {
          image: 'images/projects/erd.png',
          caption: 'Entity-Relationship Diagram for the FONKA system',
        },
      ],
      techStack: ['Laravel PHP', 'Blade', 'MS Speech Recognition API','MySQL', 'Tailwind CSS', 'JavaScript', 'HTML', 'CSS'],
      githubUrl: 'https://github.com/anafrhnh2/fonka.git',
      liveUrl: 'https://d09103.schtg.com/fonka/public/',
    },
    {
      title: 'UServe',
      role: 'Project Leader',
      shortDescription:
        'Led and contributed to the development of a university service system project requested by HEPA, UPSI.',
      coverImage: 'images/projects/userve1.png',
      overview: [
        'Led and contributed to the development of a university service system project requested by HEPA, UPSI.',
        'Handed over the project to the client after development and testing, and provided documentation for future maintenance.',
      ],
      stats: [
        { value: 'Project Leader', label: 'led project development and coordination' },
        { value: 'Agile', label: 'followed agile development practices' },
        { value: 'Team Collaboration', label: 'Experienced in teamwork, task coordination, and Agile project management.' },
        { value: 'Client Engagement', label: 'conducted weekly client meetings and updates' },
      ],
      whatIDid: [
        'Coordinated task assignments and monitored team progress to ensure timely project completion.',
        'Arrange weekly meetings with the client to gather requirements and provide progress updates.',
        'Help team members resolve issues that prevent them from completing their tasks',
        'Ensure everyone communicates and works together.',
      ],
      attachments: [
        {
          image: 'images/projects/userve4.png',
          caption: 'Services details page',
        },
        {
          image: 'images/projects/userve5.png',
          caption: 'Tracking orders page',
        },
        {
          image: 'images/projects/userve2.png',
          caption: 'Admin dashboard for managing registered sellers to ensure UPSI\'s students safety.',
        },
        {
          image: 'images/projects/userve3.png',
          caption: 'Admin dashboard for managing services.',
        },
        {
          image: 'images/projects/sprint.png',
          caption: 'My beginner sprint planning and task assignment.',
        },
      ],
      techStack: ['Laravel PHP', 'Tailwind', 'Team Collaboration', 'Sprint Planning', 'GitHub', 'Agile Development'],
      githubUrl: 'https://github.com/beibei309/upsiconnect.git',
      
    },
    {
      title: 'ManiehsBox',
      role: 'Final Year Project',
      shortDescription:
        'ManiehsBox is a web-based e-commerce and delivery system that allows customers to browse gift box catalogs, customize gift boxes, place orders...',
      coverImage: 'images/projects/m1.png',
      overview: [
        'ManiehsBox is a web-based e-commerce and delivery system that allows customers to browse gift box catalogs, customize gift boxes, place orders, and make online payments. It also provides admin functionalities to manage product listings, inventory, and orders.',
        'Developed the user interface and implemented the core functionality of the e-commerce platform.',
      ],
      stats: [
        { value: 'Top 3', label: "award at Diploma Innovative & Creative Project Exhibition (DICE '23)" },
        { value: 'E-Commerce', label: 'gift box ordering and delivery web system' },
        { value: '2 Modules', label: 'customer storefront and admin management' },
        { value: '5 Technologies', label: 'HTML, CSS, JavaScript, PHP and MySQL' },
      ],
      whatIDid: [
        'Designed the system using use case and class diagrams.',
        'Developed the user interface for the product catalogue, checkout, order details and receipt pages.',
        'Implemented gift box customisation, order placement and online payment features.',
        'Built admin functions to manage product listings, inventory and orders.',
        'Designed and integrated a MySQL database to store product, customer and order records.',
      ],
      attachments: [
        {
          image: 'images/projects/m2.png',
          caption: 'Product catalogue page',
        },
        {
          image: 'images/projects/m3.png',
          caption: 'Order details page',
        },
        {
          image: 'images/projects/m4.png',
          caption: 'Checkout page',
        },
        {
          image: 'images/projects/m5.png',
          caption: 'Receipt UI after successful payment',
        },
        {
          image: 'images/projects/m6.png',
          caption: 'Class Diagram',
        },
        {
          image: 'images/projects/m7.png',
          caption: 'Use Case Diagram',
        },
      ],
      techStack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      
    },
  ];

  ngAfterViewInit() {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            this.observer?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    this.projectCards.forEach((card) => {
      this.observer?.observe(card.nativeElement);
    });
  }

   ngOnDestroy() {
    this.observer?.disconnect();
    document.body.style.overflow = '';
  }

  // ❌ DELETE the old duplicate selectedProject, openModal, and closeModal from here
  // ✅ KEEP only the new block below:

  selectedAttachmentIndex: number | null = null;
  private lightboxTouchStartX = 0;

  get selectedAttachment(): ProjectAttachment | null {
    if (!this.selectedProject || this.selectedAttachmentIndex === null) {
      return null;
    }
    return this.selectedProject.attachments[this.selectedAttachmentIndex] ?? null;
  }

  openModal(project: Project) {
    this.selectedProject = project;
    this.selectedAttachmentIndex = null;
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    this.selectedProject = null;
    this.selectedAttachmentIndex = null;
    document.body.style.overflow = '';
  }

  openLightbox(index: number, event?: Event) {
    event?.stopPropagation();
    this.selectedAttachmentIndex = index;
  }

  closeLightbox(event?: Event) {
    event?.stopPropagation();
    this.selectedAttachmentIndex = null;
  }

  nextAttachment(event?: Event) {
    event?.stopPropagation();
    if (!this.selectedProject || this.selectedAttachmentIndex === null) return;
    const total = this.selectedProject.attachments.length;
    this.selectedAttachmentIndex = (this.selectedAttachmentIndex + 1) % total;
  }

  prevAttachment(event?: Event) {
    event?.stopPropagation();
    if (!this.selectedProject || this.selectedAttachmentIndex === null) return;
    const total = this.selectedProject.attachments.length;
    this.selectedAttachmentIndex =
      (this.selectedAttachmentIndex - 1 + total) % total;
  }

  onLightboxTouchStart(event: TouchEvent) {
    this.lightboxTouchStartX = event.touches[0].clientX;
  }

  onLightboxTouchEnd(event: TouchEvent) {
    if (!this.selectedProject || this.selectedProject.attachments.length <= 1) return;
    const diffX = this.lightboxTouchStartX - event.changedTouches[0].clientX;
    if (Math.abs(diffX) > 45) {
      if (diffX > 0) {
        this.nextAttachment();
      } else {
        this.prevAttachment();
      }
    }
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.selectedAttachmentIndex !== null) {
      this.closeLightbox();
    } else if (this.selectedProject) {
      this.closeModal();
    }
  }
}
