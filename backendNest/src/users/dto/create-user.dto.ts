export class CreateUserDto {
  name: string;
  email: string;
  role: 'ENGINEER' | 'INTERN' | 'ADMIN';
}
