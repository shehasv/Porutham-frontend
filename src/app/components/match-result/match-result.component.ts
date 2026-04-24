import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule, KeyValuePipe } from '@angular/common';

@Component({
  selector: 'app-match-result',
  standalone: true,
  imports: [CommonModule, KeyValuePipe],
  templateUrl: './match-result.component.html',
  styleUrls: ['./match-result.component.scss']
})
export class MatchResultComponent {
  @Input() result: any;
  @Output() reset = new EventEmitter<void>();

  poruthamDescriptions: { [key: string]: string } = {
    dina: "Measures everyday health, wellness, and mutual understanding.",
    gana: "Ensures matching temperaments and lifestyle harmony.",
    yoni: "Indicates physical compatibility and mutual attraction.",
    rasi: "Represents family lineage growth and broad mental compatibility.",
    rasyadhipa: "Measures psychological bonding and deep friendship.",
    mahendra: "Considered good for wealth, progeny, and long-lasting protection.",
    streeDeergha: "Ensures prosperity, wealth, and general welfare.",
    vasya: "Denotes mutual affection, love, and magnetic attraction.",
    rajju: "Highly critical check for the longevity and health of the partner.",
    vedha: "Checks for absence of pain, warding off suffering or obstacles."
  };

  getScoreColor(): string {
    if (!this.result) return '';
    const ratio = this.result.score / this.result.total;
    if (ratio >= 0.7) return 'var(--success)';
    if (ratio >= 0.5) return '#f59e0b';
    return 'var(--error)';
  }
}
