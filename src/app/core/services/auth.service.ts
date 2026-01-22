import { Injectable } from '@angular/core';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private users: User[] = [
    { id: 1, username: 'user1', language: 'en' },
    { id: 2, username: 'user2', language: 'ja' }
  ];

  login(username: string): User | null {
    return this.users.find(u => u.username === username) || null;
  }
}
