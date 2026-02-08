import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about-people',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './about-people.component.html',
  styleUrls: ['./about-people.component.css']
})
export class AboutPeopleComponent {
  nameList=["John", "Smith", "charlie", "Rishabh"]
}
