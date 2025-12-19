import { Injectable, inject } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { Router } from '@angular/router';


type UserProfile = {
  username: string
  email: string
  role: string
  token: string
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private router = inject(Router)
  private cookieService = inject(CookieService)

  userProfile = {
    "username": "", 
    "email": "",
    "role": "",
    "token": "" 
  }


  setUser(user: UserProfile) {
    const exprationDate = new Date()
    exprationDate.setHours(exprationDate.getHours() + 24)

    this.cookieService.set('LoggedInUser', user['username'], exprationDate)
    this.cookieService.set('LoggedInEmail', user['email'], exprationDate)
    this.cookieService.set('LoggedInRole', user['role'], exprationDate)
    this.cookieService.set('LoggedInToken', user['token'], exprationDate)
  }

  getUser(){
    this.userProfile.username = this.cookieService.get('LoggedInUser') || ""
    this.userProfile.email = this.cookieService.get('LoggedInEmail') || ""
    this.userProfile.role = this.cookieService.get('LoggedInRole') || ""
    this.userProfile.token = this.cookieService.get('LoggedInToken') || ""

    return this.userProfile
  }

  isLoggedIn(){
    return this.getUser().token !== ""
  }

  logout(){
    this.cookieService.delete("LoggedInUser")
    this.cookieService.delete("LoggedInEmail")
    this.cookieService.delete("LoggedInRole")
    this.cookieService.delete("LoggedInToken")
    this.router.navigate(['/login'])
  }
}
