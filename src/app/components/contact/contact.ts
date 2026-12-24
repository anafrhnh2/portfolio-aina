import {
  Component,
  AfterViewInit,
  ElementRef,
  ViewChild,
  OnDestroy,
  ChangeDetectorRef,
} from '@angular/core';
import { FormsModule } from '@angular/forms';

interface ContactLink {
  label: string;
  value: string;
  href: string;
  icon: 'email' | 'linkedin' | 'github' | 'resume';
  download?: string; 
}

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact implements AfterViewInit, OnDestroy {
  @ViewChild('contactGrid') contactGrid!: ElementRef;
  private observer?: IntersectionObserver;

  sectionTitle = 'Contact Me';
  subtitle =
    "I'm open to fresh graduate opportunities in Software Engineering, Frontend/Full-Stack Development, and QA Testing. Feel free to reach out for interviews, or a quick chat.";

  email = 'ainafarhanah2201@gmail.com';
  location = 'Klang, Selangor, Malaysia';
  copied = false;

  // Form fields
  formData = {
    name: '',
    email: '',
    subject: '',
    message: '',
  };

  sending = false;
  submitted = false;
  errorMessage = '';

  private readonly formspreeEndpoint = 'https://formspree.io/f/xaejlgjq';

  contactLinks: ContactLink[] = [
    {
      label: 'Email',
      value: 'ainafarhanah2201@gmail.com',
      href: 'mailto:ainafarhanah2201@gmail.com',
      icon: 'email',
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/aina-farhanah-haszdree',
      href: 'https://www.linkedin.com/in/aina-farhanah-haszdree',
      icon: 'linkedin',
    },
    {
      label: 'GitHub',
      value: 'github.com/anafrhnh2',
      href: 'https://github.com/anafrhnh2',
      icon: 'github',
    },
    {
      label: 'My Resume',
      value: 'Resume Aina Farhanah',
      href: 'resume/Resume_Aina-Farhanah.pdf',
      icon: 'resume',
      download: 'Resume_Aina-Farhanah.pdf',
    },
  ];

  currentYear = new Date().getFullYear();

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

    if (this.contactGrid) {
      this.observer.observe(this.contactGrid.nativeElement);
    }
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }

  copyEmail(event: Event) {
    event.preventDefault();
    event.stopPropagation();
    navigator.clipboard.writeText(this.email).then(() => {
      this.copied = true;
      setTimeout(() => (this.copied = false), 2000);
    });
  }

  constructor(private cdr: ChangeDetectorRef) {}
  async onSubmit() {
    if (!this.formData.name || !this.formData.email || !this.formData.message) {
      return;
    }

    this.sending = true;
    this.errorMessage = '';
    this.submitted = false;

    try {
      const response = await fetch(this.formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: this.formData.name,
          email: this.formData.email,
          subject: this.formData.subject || 'New Portfolio Message',
          message: this.formData.message,
        }),
      });

      if (response.ok) {
        this.submitted = true;
        this.formData = { name: '', email: '', subject: '', message: '' };
      } else {
        this.errorMessage =
          'Something went wrong. Please try again or email me directly.';
      }
    } catch {
      this.errorMessage =
        'Network error. Please check your connection and try again.';
    } finally {
      this.sending = false;
      this.cdr.detectChanges(); // 
    }
  }
}
