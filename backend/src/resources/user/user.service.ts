import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Not, Repository } from 'typeorm';
import { UserEntity } from '@resources/user/entites/user.entity';
import { QueryDto } from '@/common/dto/query-dto';
import { UpdateDto } from '@resources/user/dto/update.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
  ) {}

  /**
   * Находит пользователя по идентификатору.
   *
   * @param userId Идентификатор пользователя
   *
   * @returns Сериализованный пользователь
   *
   * @throws HttpException 404 — пользователь не найден
   */
  async getUser(userId: string) {
    const user = await this.userRepository.findOne({
      where: { userId },
    });

    if (!user) {
      throw new HttpException('User not found.', HttpStatus.NOT_FOUND);
    }

    return this.sanitizeUser(user);
  }

  /**
   * Возвращает рекомендуемых пользователей.
   *
   * @param userId Идентификатор пользователя
   *
   * @returns Коллекцию сериализованных пользователей
   */
  async getUsersRecommendation(userId: string | null) {
    const users = await this.userRepository.find({
      where: {
        ...(userId ? { userId: Not(userId) } : {}),
      },
    });

    // TODO: Сделать, чтобы выдавались пользователи которые подписаны на подписку

    return this.sanitizeUsers(users);
  }

  /**
   * Возвращает пользователей.
   *
   * @param query параметры запросы
   *
   * @returns Коллекцию сериализованных пользователей
   */
  async getUsers(query: QueryDto) {
    const search = query.search?.trim();

    if (!search) {
      return [];
    }

    const users = await this.userRepository.find({
      where: [
        { username: ILike(`%${search}%`) },
        { bio: ILike(`%${search}%`) },
      ],
    });

    return this.sanitizeUsers(users);
  }

  /**
   * Изменяет и возращает авторизированного пользователя.
   *
   * @param userId индикатор редактируемого пользователя
   * @param updData новые данные
   *
   * @returns Сериализованный пользователь
   *
   * @throws HttpException 404 — пользователь не найден
   */
  async updateUser(userId: string, updData: UpdateDto) {
    const user = await this.userRepository.findOne({
      where: { userId },
    });

    if (!user) {
      throw new HttpException('User not found.', HttpStatus.NOT_FOUND);
    }

    const updatedUser = { ...updData };

    if (updatedUser.password) {
      updatedUser.password = await bcrypt.hash(updatedUser.password, 10);
    }

    const updUser = this.userRepository.merge(user, updatedUser);
    const savedUser = await this.userRepository.save(updUser);

    return this.sanitizeUser(savedUser);
  }

  /**
   * Удаляет и возращает авторизированного пользователя.
   *
   * @param userId индикатор редактируемого пользователя
   *
   * @returns Сериализованный пользователь
   *
   * @throws HttpException 404 — пользователь не найден
   */
  async deleteUser(userId: string) {
    const user = await this.userRepository.findOne({
      where: { userId },
    });

    await this.userRepository.update({ userId }, { refreshTokenHash: null });

    if (!user) {
      throw new HttpException('User not found.', HttpStatus.NOT_FOUND);
    }

    await this.userRepository.delete(userId);

    return this.sanitizeUser(user);
  }

  /**
   * Создает JSON-представление пользователя без чувствительных полей.
   *
   * @param user Пользователь
   *
   * @returns Публичный профиль с метой счетчиков
   */
  public sanitizeUser(user: UserEntity) {
    return {
      userId: user.userId,
      username: user.username,
      bio: user.bio,
      avatarUrl: user.avatarUrl,
      meta: {
        countFollowers: user.countFollowers,
        countSubscriptions: user.countSubscriptions,
        countPosts: user.countPosts,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    };
  }

  /**
   * Сериализует коллекцию пользователей.
   *
   * @param users Пользователи
   *
   * @returns Коллекцию публичных профилей
   */
  public sanitizeUsers(users: UserEntity[]) {
    return users.map((user) => this.sanitizeUser(user));
  }
}
