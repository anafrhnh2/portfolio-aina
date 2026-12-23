import { Component } from '@angular/core';

interface SkillGroup {
  category: string;
  items: string[];
}

@Component({
  imports: [],
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})

export class About {
  sectionTitle = 'About Me';
  bio = `I am a passionate web developer with a strong focus on creating beautiful and functional web applications.`;

  skillsGroups: SkillGroup[] = [
    {
      category: 'Frontend',
      items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Angular', 'React'],
    },
    {
      category: 'Backend & Databases',
      items: ['Node.js', 'Python', 'SQL', 'MongoDB'],
    },
    {
      category: 'Tools & Platforms',
      items: ['Katalon Studio', 'Docker', 'AWS', 'Linux'],
    }
  ];
}