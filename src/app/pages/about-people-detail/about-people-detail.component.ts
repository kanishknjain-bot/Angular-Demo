import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-about-people-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about-people-detail.component.html',
  styleUrls: ['./about-people-detail.component.css']
})
export class AboutPeopleDetailComponent {
  name = ''
  firstName = ''
  lastName = ''
  constructor(private route: ActivatedRoute){
    this.name = route.snapshot.params['name']
    this.firstName = route.snapshot.queryParams['firstName']
    this.lastName = route.snapshot.queryParams['lastName']
  }
}
