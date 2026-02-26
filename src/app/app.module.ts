import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { UserDashboardComponent } from './shared/components/user-dashboard/user-dashboard.component';
import { UserDetailsComponent } from './shared/components/user-details/user-details.component';
import { UserFormComponent } from './shared/components/user-form/user-form.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { AppRouting } from './app-routing.module';
import { ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from './shared/material/material.module';
import { UserCardComponent } from './shared/components/user-card/user-card.component';
import { GetConfirmComponent } from './shared/components/get-confirm/get-confirm.component';

@NgModule({
  declarations: [
    AppComponent,
    UserDashboardComponent,
    UserDetailsComponent,
    UserFormComponent,
    NavbarComponent,
    UserCardComponent,
    GetConfirmComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRouting,
    ReactiveFormsModule,
    MaterialModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
