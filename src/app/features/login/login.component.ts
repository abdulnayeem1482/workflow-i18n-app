import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { AuthService } from '../../core/services/auth.service';
import { LanguageService } from '../../core/services/language.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [TranslateModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  constructor(
  private authService: AuthService,
  private languageService: LanguageService,
  private router: Router
) {}


  login(username: string) {
  const user = this.authService.login(username);

  if (user) {
    this.languageService.setLanguage(user.language);
    document.body.className = user.language === 'ja' ? 'theme-ja' : 'theme-en';
    this.router.navigate(['/app/dashboard']);
  } else {
    alert('Invalid user');
  }
}

}
