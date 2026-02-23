import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';
import { UserCardComponent } from '../user-card/user-card.component';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-user-list',
    standalone: true,
    imports: [UserCardComponent, FormsModule],
    templateUrl: './user-list.component.html',
    styleUrl: './user-list.component.scss'
})
export class UserListComponent implements OnInit {
    private readonly userService = inject(UserService);

    users = signal<User[]>([]);
    isLoading = signal(true);
    error = signal<string | null>(null);
    searchQuery = signal('');

    filteredUsers = computed(() => {
        const query = this.searchQuery().toLowerCase().trim();
        if (!query) return this.users();
        return this.users().filter(user =>
            user.name.toLowerCase().includes(query) ||
            user.company.toLowerCase().includes(query) ||
            user.email.toLowerCase().includes(query) ||
            user.state.toLowerCase().includes(query) ||
            user.country.toLowerCase().includes(query)
        );
    });

    ngOnInit(): void {
        this.fetchUsers();
    }

    fetchUsers(): void {
        this.isLoading.set(true);
        this.error.set(null);

        this.userService.getUsers().subscribe({
            next: (users) => {
                this.users.set(users);
                this.isLoading.set(false);
            },
            error: (err) => {
                this.error.set('Failed to load users. Please check your connection and try again.');
                this.isLoading.set(false);
                console.error('Error fetching users:', err);
            }
        });
    }

    onSearchChange(value: string): void {
        this.searchQuery.set(value);
    }

    retry(): void {
        this.fetchUsers();
    }
}
