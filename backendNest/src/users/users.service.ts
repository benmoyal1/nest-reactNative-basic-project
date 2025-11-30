import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

export interface User {
  id: number;
  role: 'ADMIN' | 'INTERN' | 'ENGINEER';
  name: string;
  email: string;
}

const data: User[] = [
  {
    id: 1,
    role: 'ADMIN',
    name: 'Alice Johnson',
    email: 'alice.johnson@example.com',
  },
  {
    id: 2,
    role: 'INTERN',
    name: 'Bob Smith',
    email: 'bob.smith@example.com',
  },
  {
    id: 3,
    role: 'ENGINEER',
    name: 'Charlie Brown',
    email: 'charlie.brown@example.com',
  },
  {
    id: 4,
    role: 'INTERN',
    name: 'Diana Prince',
    email: 'diana.prince@example.com',
  },
  {
    id: 5,
    role: 'ENGINEER',
    name: 'Ethan Hunt',
    email: 'ethan.hunt@example.com',
  },
];

@Injectable()
export class UsersService {
  private users: User[] = data;

  findAll(role?: 'INTERN' | 'ENGINEER' | 'ADMIN'): User[] {
    if (role) {
      return this.users.filter((user) => user.role === role);
    }
    return this.users;
  }

  findOne(id: number): User {
    const user = this.users.find((user) => user.id === id);
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  create(createUserDto: CreateUserDto): User {
    const sortedByHighestId = [...this.users].sort((a, b) => b.id - a.id);
    const newUser: User = {
      id: sortedByHighestId[0].id + 1,
      ...createUserDto,
    };
    this.users.push(newUser);
    return newUser;
  }

  update(id: number, updateUserDto: UpdateUserDto): User {
    this.users = this.users.map((user) => {
      if (user.id === id) {
        return { ...user, ...updateUserDto };
      }
      return user;
    });

    return this.findOne(id);
  }

  delete(id: number): User {
    const removedUser = this.findOne(id);
    this.users = this.users.filter((user) => user.id !== id);
    return removedUser;
  }
}
