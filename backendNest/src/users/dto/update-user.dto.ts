export class UpdateUserDto {
  name?: string;
  email?: string;
  role?: 'ENGINEER' | 'INTERN' | 'ADMIN';
}
