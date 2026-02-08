import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './nav-bar.component.html',
  styleUrls: ['./nav-bar.component.css']
})
export class NavBarComponent {
  isLoggedIn: boolean = false
  constructor(private authService : AuthService, private router : Router){
    this.isLoggedIn = authService.isLoggedIn
  }

  handleLogIn(){
    this.authService.logIn()
    this.isLoggedIn = this.authService.isLoggedIn
    this.router.navigate(['/dashboard'])
  }

  handleLogOut(){
    this.authService.logOut()
    this.isLoggedIn = this.authService.isLoggedIn  
    this.router.navigate(['/home'])
  }

}
