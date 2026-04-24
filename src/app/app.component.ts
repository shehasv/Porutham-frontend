import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatchFormComponent } from './components/match-form/match-form.component';
import { MatchResultComponent } from './components/match-result/match-result.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, MatchFormComponent, MatchResultComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Porutham';
  matchResult: any = null;

  onMatchCalculated(result: any) {
    this.matchResult = result;
  }
}
