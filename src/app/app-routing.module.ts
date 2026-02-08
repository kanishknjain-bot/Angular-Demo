import { Routes } from "@angular/router";
import { HomeComponent } from "./pages/home/home.component";
import { AboutComponent } from "./pages/about/about.component";
import { PageNotFoundComponent } from "./pages/page-not-found/page-not-found.component";
import { AboutCompanyComponent } from "./pages/about-company/about-company.component";
import { AboutPeopleComponent } from "./pages/about-people/about-people.component";
import { AboutPeopleDetailComponent } from "./pages/about-people-detail/about-people-detail.component";
import { DashboardComponent } from "./pages/dashboard/dashboard.component";
import { UnauthorizedComponent } from "./pages/unauthorized/unauthorized.component";
import { AuthGuard } from "./guards/auth.guard";
import { ContactComponent } from "./pages/contact/contact.component";
import { UnsavedGuard } from "./guards/unsaved.guard";
import { OrdersResolver } from "./resolvers/orders.resolver";
export const routes : Routes = [
  // Redirect - deep linking
  {path: '', redirectTo:'/home', pathMatch:"full"},
  {path: 'home', component: HomeComponent},
  {path: 'about', component: AboutComponent, children:[
        {path: '', redirectTo: '/about/company',pathMatch:'full'},
        {path: 'company', component: AboutCompanyComponent},
        {path: 'people', component: AboutPeopleComponent},
        {path: 'people/:name', component: AboutPeopleDetailComponent}
  ]},
  {
    path: 'payments', 
    resolve:{orders: OrdersResolver},
    loadComponent: ()=> 
      import('./pages/payments/payments.component').then(c => c.PaymentsComponent)},
  {path: 'dashboard', component: DashboardComponent, canActivate:[AuthGuard]},
  {path: 'unauthorized', component: UnauthorizedComponent},
  {path: 'contact', component: ContactComponent, canDeactivate: [UnsavedGuard]},
  {path: '**', component: PageNotFoundComponent}
];