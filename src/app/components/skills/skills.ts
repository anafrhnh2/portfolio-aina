import {
  Component,
  AfterViewInit,
  ElementRef,
  QueryList,
  ViewChildren,
  OnDestroy,
} from '@angular/core';

interface SkillGroup {
  category: string;
  subtitle: string;
  icon: 'frontend' | 'backend' | 'qa' | 'tools';
  items: string[];
}

@Component({
  selector: 'app-skills',
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills implements AfterViewInit, OnDestroy {
  @ViewChildren('skillCard') skillCards!: QueryList<ElementRef>;
  private observer?: IntersectionObserver;

  sectionTitle = 'Stacks';
  intro =
    'Technologies, frameworks, and testing tools I use/familiar with in my projects and work.';

  skillGroups: SkillGroup[] = [
    {
      category: 'Frontend Development',
      subtitle: 'Responsive UIs & component-based architecture',
      icon: 'frontend',
      items: ['Angular', 'Vue.js / Nuxt UI', 'Tailwind CSS', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Figma'],
    },
    {
      category: 'Backend & Database',
      subtitle: 'Application logic, APIs & relational data',
      icon: 'backend',
      items: ['Laravel / PHP', 'CodeIgniter', 'Node.js & Express', 'Oracle Database', 'MySQL', 'REST APIs'],
    },
    {
      category: 'QA & Testing',
      subtitle: 'Structured verification & release confidence',
      icon: 'qa',
      items: ['UAT Briefing & Reports', 'Test Case Design', 'Katalon Studio (Learning)', 'Black-Box Testing', 'Bug Tracking', 'API Testing'],
    },
    {
      category: 'Tools & Workflow',
      subtitle: 'Version control, local dev & collaboration',
      icon: 'tools',
      items: ['Git & GitHub', 'GitLab CI/CD', 'Postman', 'ClickUp', 'Laragon', 'VS Code','Miro'],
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

    this.skillCards.forEach((card) => {
      this.observer?.observe(card.nativeElement);
    });
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}
