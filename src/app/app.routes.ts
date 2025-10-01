import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { ContactComponent } from './pages/contact/contact.component';
import { PromotionComponent } from './pages/promotion/promotion.component';
import { PanierComponent } from './pages/panier/panier.component';
import { HommeComponent } from './pages/vetements/homme/homme.component';
import { FemmeComponent } from './pages/vetements/femme/femme.component';
import { EnfantComponent } from './pages/vetements/enfant/enfant.component';
import { SingleComponent } from './pages/vetements/single/single.component';
import { RegisterComponent } from './pages/auth/register/register.component';
import { LoginComponent } from './pages/auth/login/login.component';

export const routes: Routes = [
  {
    path:"",
    component:HomeComponent
  },
  {
    path:"about",
    component:AboutComponent
  },
  {
    path:"contact",
    component:ContactComponent
  },
  {
    path:"promotion",
    component:PromotionComponent
  },
  {
    path:"panier",
    component:PanierComponent
  },
  {
    path:"hommes",
    component:HommeComponent
  },
  {
    path:"femmes",
    component:FemmeComponent
  },
  {
    path:"enfants",
    component:EnfantComponent
  },
  {
    path:"single",
    component:SingleComponent
  },
  {
    path:"register",
    component:RegisterComponent
  },
  {
    path:"login",
    component:LoginComponent
  }
];
