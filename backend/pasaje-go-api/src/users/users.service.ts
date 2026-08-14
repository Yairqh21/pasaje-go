import { Injectable, InternalServerErrorException, Logger, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
  private readonly logger = new Logger('UsersService');

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(createUserDto: CreateUserDto) {
    try {
      const user = this.userRepository.create(createUserDto);
      await this.userRepository.save(user);
      delete user.password;
      return user;
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }

  async findAll() {
    return this.userRepository.find({
      select: ['uid', 'username', 'email', 'role', 'isActive', 'createdAt', 'updatedAt']
    });
  }

  async findOne(uid: string) {
    const user = await this.userRepository.findOneBy({ uid });
    if (!user) throw new NotFoundException(`User with id ${uid} not found`);
    return user;
  }

  async findOneByEmail(email: string) {
    const user = await this.userRepository.findOne({
      where: { email },
      select: { email: true, password: true, uid: true, role: true, isActive: true },
    });
    return user;
  }

  async update(uid: string, updateUserDto: UpdateUserDto) {
    const user = await this.userRepository.preload({
      uid,
      ...updateUserDto
    });
    
    if (!user) throw new NotFoundException(`User with id ${uid} not found`);

    try {
      await this.userRepository.save(user);
      return user;
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }

  async remove(uid: string) {
    const user = await this.findOne(uid);
    user.isActive = false;
    await this.userRepository.save(user);
    return { message: `User ${uid} deactivated successfully` };
  }

  private handleDBExceptions(error: any) {
    if (error.code === '23505') {
      throw new InternalServerErrorException('User already exists in DB');
    }
    this.logger.error(error);
    throw new InternalServerErrorException('Unexpected error, check server logs');
  }
}
