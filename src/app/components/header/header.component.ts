import { Component, OnInit, Output, EventEmitter, Input, inject } from '@angular/core'
import { MatMenuTrigger, MatMenu, MatMenuItem } from '@angular/material/menu'
import { MatIcon } from '@angular/material/icon'
import { MatIconButton } from '@angular/material/button'
import { MatToolbar, MatToolbarRow } from '@angular/material/toolbar'
import { MatDialog } from '@angular/material/dialog'
import { UserService } from '../../services/user.service'

import { AuthService } from '../../services/auth.service'
import { AlertDialogComponent } from '../alert-dialog/alert-dialog.component'

type UserProfile = {
  username: string
  email: string
  role: string
  token: string
}
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  standalone: true,
  imports: [
    MatToolbar,
    MatToolbarRow,
    MatIconButton,
    MatIcon,
    MatMenuTrigger,
    MatMenu,
    MatMenuItem
  ]
})
export class HeaderComponent implements OnInit {

  // สร้างตัวแปรไว้เก็บข้อมูลผู้ใช้งานที่ Login
  userProfile: UserProfile = {
    "username": "",
    "email": "",
    "role": "",
    "token": ""
  }

  @Output() sidenavToggle = new EventEmitter<void>();
  @Input() isOpened?: boolean

  pageName: string = 'Stock'
  version = '17.3'

  private auth = inject(AuthService)
  private dialog = inject(MatDialog)

  ngOnInit(): void {
    this.userProfile = this.auth.getUser()
  }

  onToggleSidenav() {
    this.sidenavToggle.emit()
  }

  onClickSignout() {
  // 1. เปิด Dialog แสดงข้อความแจ้งเตือน
  this.dialog.open(AlertDialogComponent, {
    data: {
      title: 'ออกจากระบบ',
      icon: 'logout',
      iconColor: 'red',
      subtitle: 'กำลังกลับเข้าสู่หน้าล็อคอิน',
    },
    disableClose: true,
    panelClass: 'sweet-alert-dialog-panel',
  })

  // 2. ทำการ Log out ทันที
  this.auth.logout()

  // 3. หน่วงเวลา 1.5 วินาที (1500 มิลลิวินาที) ก่อนเปลี่ยนหน้า
  // เพื่อให้ผู้ใช้มีเวลาเห็น Alert Dialog ก่อนที่หน้าจะถูกเปลี่ยน
  setTimeout(() => {
    window.location.href = '/login'
  }, 1500) // หน่วงเวลาตามที่ต้องการ (เช่น 1.5 วินาที)
}

}