import { Component, Inject, OnInit, inject } from '@angular/core'
import { Router } from '@angular/router'
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms'
import { MatIconButton, MatButton } from '@angular/material/button'
import { MatIcon } from '@angular/material/icon'
import { MatInput } from '@angular/material/input'
import { MatFormField, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatCard, MatCardImage, MatCardHeader, MatCardTitle, MatCardContent, MatCardActions } from '@angular/material/card'
import { MatDialog } from '@angular/material/dialog'
import { Meta } from '@angular/platform-browser'

// Import user service
import { UserService } from '../../services/user.service'

import { AuthService } from '../../services/auth.service'
import { AlertDialogComponent } from '../alert-dialog/alert-dialog.component'

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrl: './login.component.scss',
    standalone: true,
    imports: [
        MatCard,
        MatCardImage,
        MatCardHeader,
        MatCardTitle,
        MatCardContent,
        MatFormField,
        MatLabel,
        MatInput,
        MatIcon,
        MatSuffix,
        MatIconButton,
        MatCardActions,
        MatButton,
        ReactiveFormsModule
    ],
})
export class LoginComponent implements OnInit {
  // Form Validation
  loginForm!: FormGroup
  submitted: boolean = false

  // Variables สำหรับรับค่าจากฟอร์ม
  userData = {
    username: '',
    password: '',
  }

  // สร้างตัวแปรเก็บข้อมูลการ Login
  userLogin = {
    "username": "",
    "email": "",
    "role": "",
    "token": ""
  }

  // สำหรับซ่อนแสดง password
  hide = true
  
  private meta = inject(Meta)
  private http = inject(UserService)
  private router = inject(Router)
  private formBuilder = inject(FormBuilder)
  private auth = inject(AuthService)
  private dialog = inject(MatDialog)

  ngOnInit() {

    // กำหนด Meta Tag description
    this.meta.addTag({ name: 'description', content: 'Login page for Stock Management' })

    // กำหนดค่าให้กับ Form
    this.loginForm = this.formBuilder.group({
      username: ['user1', [Validators.required, Validators.minLength(3)]], // iamsamit
      password: ['User1@1234', [Validators.required, Validators.minLength(8)]], // Samit@1234
    })


    if (this.auth.isLoggedIn()){
      window.location.href = '/dashboard'
    }
  }

  // ฟังก์ชัน Submit สำหรับ Login
  submitLogin() {
    this.submitted = true
    if (this.loginForm.invalid) {
      return
    } else {
      this.userData.username = this.loginForm.value.username
      this.userData.password = this.loginForm.value.password

      console.log(this.userData)

      // เรียกใช้งาน Service สำหรับ Login
      this.http.Login(this.userData).subscribe({
        next: (data: any) => {
          if(data.token != null){
            
            this.dialog.open(AlertDialogComponent, {
              data: {
                title: 'ยินดีตอนรับเข้าสู่ระบบ',
                icon: 'check_circle',
                iconColor: 'green',
                subtitle: 'กำลังเปลี่ยนไปยังหน้าหลัก',
              },
              disableClose: true,
              panelClass: 'sweet-alert-dialog-panel',
            })
            
            this.userLogin ={
              "username": data.userData.userName,
              "email": data.userData.email,
              "role": data.userData.roles[0],
              "token": data.token
            }

            this.auth.setUser(this.userLogin)
            
            setTimeout(() => {
              window.location.href = '/dashboard'
            }, 2000)
          }
          // console.log(data)
        },
        error: (error) => {
          console.log(error)
           this.dialog.open(AlertDialogComponent, {
              data: {
                title: 'มีข้อผิดพลาด',
                icon: 'error',
                iconColor: 'red',
                subtitle: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง',
              },
              disableClose: true,
              panelClass: 'sweet-alert-dialog-panel',
            })
        }
      })

    }
  }

  // สำหรับลิงก์ไปหน้า Register
  onClickRegister() {
    this.router.navigate(['/register'])
  }
}