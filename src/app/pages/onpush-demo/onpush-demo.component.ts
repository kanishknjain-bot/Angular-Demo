import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-onpush-demo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './onpush-demo.component.html',
  styleUrls: ['./onpush-demo.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OnpushDemoComponent {
  @Input() data : {message: string} = {message: ''}
}
