import {
  Component,
  AfterViewInit,
  ElementRef,
  QueryList,
  ViewChildren,
  OnDestroy,
} from '@angular/core';

interface ProjectBadge {
  label: string;
  href: string;
}

interface EducationItem {
  year: string;
  logo: string;
  level: string;
  institution: string;
  details: string[];
  projectBadge?: ProjectBadge;
  quote?: string;
}

interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  highlights: string[];
  tags: string[];
  projectBadge?: ProjectBadge;
}

@Component({
  imports: [],
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About implements AfterViewInit, OnDestroy {
  @ViewChildren('expCard') expCards!: QueryList<ElementRef>;
  private observer?: IntersectionObserver;

  sectionTitle = 'About Me';
  bio = `I would say that Im a quick learner who values preparation and understanding before starting a task. I'm quite independent when it comes to working. I enjoy having my own space to focus and complete tasks, but I'm also comfortable collaborating with teammates. I think i am more motivated when I work onsite rather than at home. I'm always curious to explore new things and find inspiration in different experiences.`;
  // 0 = closed cover, 1 = Education 1, 2 = Education 2, etc.
  currentPage = 0;

  educationList: EducationItem[] = [
    {
      logo: 'images/logosmk.png',
      year: '2016 – 2020',
      level: 'Sijil Pelajaran Malaysia (SPM)',
      institution: 'SMK Sri Andalas, Klang',
      details: [
        'Focused on Computer Science stream.',
        'Achieved 5A grades in SPM.',
      ],
      quote: 'Always learning, building, and testing.',
    },
    {
      logo: 'images/upsilogo.png',
      year: 'Oct 2021 – Sep 2023',
      level: 'Diploma in Computer Science',
      institution: 'Universiti Pendidikan Sultan Idris (UPSI)',
      details: ['CGPA: 3.71/4.0'],
      quote: 'Strong foundations make great software.',
    },
    {
      logo: 'images/upsilogo.png',
      year: 'Oct 2023 – Jan 2027',
      level: "Bachelor's Degree in Software Engineering",
      institution: 'Universiti Pendidikan Sultan Idris (UPSI)',
      details: ['CGPA: 3.77/4.0', 'Graduation: Nov 2027'],
      quote: 'Strong foundations make great software.',
    },
  ];

     showPartTime = false;

  experienceList: ExperienceItem[] = [
    {
      period: 'Aug 2026 – Jan 2027',
      role: 'Software Engineer Intern',
      company: 'MyOne Corporation Sdn. Bhd.',
      location: 'Petaling Jaya, Selangor',
      highlights: [
        'Developed the MyID Access submission application for both Admin and User interfaces on the MyDigital ID Developer Portal with Nuxt.js.',
        'Developed approximately 255 test cases, and assisted in conducting User Acceptance Testing (UAT) sessions with clients.',
        'Tested and validated the functionality of the MyDigital ID Developer Portal. Used Postman to test email verification.',
      ],
      tags: ['Vue / Nuxt.js', 'Postman', 'Oracle', 'UAT', 'ClickUp', 'Attention to Detail', 'Problem-Solving', 'Multitasking'],
      projectBadge: {
        label: 'View Project: MyDigital ID Developer Portal →',
        href: '#projects',
      },
    },
    {
      period: 'Jun 2023 – Aug 2023',
      role: 'Full-Stack Web Developer Intern',
      company: 'UPSI Sport City',
      location: 'Tanjung Malim, Perak',
      highlights: [
        'Collaborated with a team of 3 to develop an Event Management Booking System using PHP, HTML, and CSS.',
        'Designed and developed a MySQL database, including creating and managing database tables using phpMyAdmin.',
        'Implemented system functionalities and integrated the database to support event booking and management operations.',
      ],
      tags: ['HTML', 'CSS', 'PHP', 'MySQL', 'phpMyAdmin', 'Teamwork'],
    },
  ];

  partTimeList: ExperienceItem[] = [
    {
      period: 'Aug 2025 – Sep 2025',
      role: 'Sales Promoter Part-Time',
      company: 'Lokalteez',
      location: 'Klang, Selangor',
      highlights: [
        'Promoted, assisted and introduced products to potential customers to increase brand awareness and drive sales.',
        'Handled customer transactions and supported daily sales operations.',
        'Maintained product displays and ensured merchandise was presented neatly and attractively.',
      ],
      tags: ['Communication', 'Cash Handling', 'Customer Service'],
    },
    {
      period: 'Aug 2023 – Oct 2023',
      role: 'Store Crew Part-Time',
      company: '7 Eleven Sdn. Bhd.',
      location: 'Klang, Selangor',
      highlights: [
        'Maintained daily store operations independently while handling multiple responsibilities with minimal supervision.',
        'Resolved customer complaints and handled difficult customer interactions professionally.',
        'Managed cash transactions, payment processing, and cashier operations.',
      ],
      tags: ['Problem Solving', 'Cash Handling', 'Customer Service', 'Multitasking', 'Time Management', 'Independent Working'],
    },
    {
      period: 'Jun 2021 – Sep 2021',
      role: 'Crew Member Part-Time',
      company: 'Marrybrown Sdn. Bhd.',
      location: 'Klang, Selangor',
      highlights: [
        'Demonstrated strong time management and multitasking skills while handling multiple responsibilities in a fast-paced environment.',
        'Resolved customer concerns professionally while maintaining good customer service and communication.',
      ],
      tags: ['Problem Solving', 'Teamwork', 'Customer Service', 'Multitasking', 'Time Management'],
    },
  ];

  togglePartTime() {
    this.showPartTime = !this.showPartTime;
  }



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
      { threshold: 0.15 }
    );

    this.expCards.forEach((card) => {
      this.observer?.observe(card.nativeElement);
    });
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }

  get totalPages(): number {
    return this.educationList.length;
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    } else {
      this.currentPage = 0;
    }
  }

  prevPage() {
    if (this.currentPage > 0) {
      this.currentPage--;
    }
  }

  getSheetZIndex(index: number): number {
    const sheetNumber = index + 1;
    return this.currentPage > sheetNumber
      ? sheetNumber
      : this.totalPages + 1 - sheetNumber;
  }
}
