import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-about-components',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  templateUrl: './about-components.component.html',
  styleUrls: ['./about-components.component.css']
})
export class AboutComponentsComponent {

}
