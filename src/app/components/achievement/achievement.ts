import {
  Component,
  AfterViewInit,
  ElementRef,
  QueryList,
  ViewChildren,
  OnDestroy,
  HostListener,
} from '@angular/core';

interface AchievementItem {
  year: string;
  category: 'Competition' | 'Academic' | 'Certification' | 'Leadership';
  title: string;
  issuer: string;
  description: string;
  highlight?: string;
  image?: string;
}

@Component({
  selector: 'app-achievement',
  imports: [],
  templateUrl: './achievement.html',
  styleUrl: './achievement.css',
})
export class Achievement implements AfterViewInit, OnDestroy {
  @ViewChildren('achCard') achCards!: QueryList<ElementRef>;
  private observer?: IntersectionObserver;

  sectionTitle = 'Achievements & Certificates';
  intro =
    'Key milestones across innovation competitions, academics, and personal growth.';

  selectedAchievement: AchievementItem | null = null;

  achievements: AchievementItem[] = [
    {
      year: '2026',
      category: 'Competition',
      title: 'Pre-Qualifier to World\'s Best Tester Competition',
      issuer: 'Malaysian Software Testing Board (MSTB)',
      description: 'Placed 214th out of 351 participants with score 40.5/130.',
      highlight: 'Credential ID: 136592069 ',
      image: 'images/certs/mstb.jpg',
    },
    {
      year: '2026',
      category: 'Competition',
      title: 'Silver Medal - International Conference & Innovation in Early Childhood Care & Education',
      issuer: '4th ICIECCE 2026',
      description: 'Submit FONKA Project in the innovation competition and won the silver medal.',
      highlight: 'Credential ID: 136592069 ',
      image: 'images/certs/fonka.jpg',
    },
     {
      year: '2026',
      category: 'Certification',
      title: 'AWS S3 Basic Certificate',
      issuer: 'Coursera',
      description: 'Completed the AWS S3 Basic course with a focus on object storage and data management.',
      highlight: '',
      image: 'images/certs/aws3.jpg',
    },
     {
      year: '2025',
      category: 'Certification',
      title: 'AI For MY Future',
      issuer: 'Microsoft & Pepper Labs',
      description: 'Covered skills, AI Basics, Responsible AI, Generative AI, Microsoft Copilot & AI Inclusivity.',
      highlight: 'Certificate ID: xb0nqoeamm ',
      image: 'images/certs/ai.jpg',
    },
     {
      year: '2023',
      category: 'Competition',
      title: 'TOP 3 Awards - Diploma Innovative & Creative Project Exhibition (DICE \'23)',
      issuer: 'Universiti Pendidikan Sultan Idris (UPSI)',
      description:
        'TOP 3 Computer Science Awards',
      highlight: '',
      image: 'images/certs/DICE_Awards.png',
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

    this.achCards.forEach((card) => {
      this.observer?.observe(card.nativeElement);
    });
  }

  ngOnDestroy() {
    this.observer?.disconnect();
    document.body.style.overflow = '';
  }

  openPreview(item: AchievementItem) {
    if (!item.image) return;
    this.selectedAchievement = item;
    document.body.style.overflow = 'hidden';
  }

  closePreview() {
    this.selectedAchievement = null;
    document.body.style.overflow = '';
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.selectedAchievement) {
      this.closePreview();
    }
  }
}
