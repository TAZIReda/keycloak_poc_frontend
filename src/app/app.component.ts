import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ThemeService } from './core/services/theme.service';
import { MockService } from './features/users/mock.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'keycloak-poc';

  constructor(private userService:  MockService,private themeService: ThemeService) {}

  ngOnInit() {
    this.themeService.theme$.subscribe(theme => {
      document.documentElement.setAttribute('theme', theme);
    });

    console.log('object');
    // this.userService.getUsers().subscribe((data) => {
      // console.log("🚀 ~ AppComponent ~ ngOnInit ~ data:", data)
    // }
    // );
  }
}
