import { Component, input } from '@angular/core';
import { User } from '../../models/user.model';

@Component({
    selector: 'app-user-card',
    standalone: true,
    templateUrl: './user-card.component.html',
    styleUrl: './user-card.component.scss'
})
export class UserCardComponent {
    user = input.required<User>();

    onImageError(event: Event): void {
        const img = event.target as HTMLImageElement;
        img.src = 'https://ui-avatars.com/api/?name=' + encodeURIComponent(this.user().name) + '&background=6c5ce7&color=fff&size=128';
    }
}
