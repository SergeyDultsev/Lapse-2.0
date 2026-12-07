import {
  Injectable,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from '@resources/user/entites/user.entity';
import { UserService } from "@resources/user/user.service";

@Injectable()
export class FollowService {
  constructor(
      @InjectRepository(UserEntity)
      private userRepository: Repository<UserEntity>,
      private userService: UserService,
  ) {}

  /**
   * Возвращает пользователя на кого подписан.
   *
   * @param userId
   * @param targetId
   *
   * @returns Новая подписка - пользователь
   */
  changeFollowed(
      userId: string,
      targetId: string,
  ) {
    return 'This action adds a new follow';
  }

  /**
   * Удаляет пользователя из подписок.
   *
   * @param targetId
   *
   * @returns Удаленный пользователь
   */
  removeSubscriptions(
      targetId: string,
  ) {
    return 'This action delete a follow';
  }

  /**
   * Возвращает пользователей на кого подписан.
   *
   * @param userId
   *
   * @returns Коллекцию сериализованных пользователей
   */
  getFollowers(userId: string) {
    return `This action returns a #${userId} follow`;
  }

  /**
   * Возвращает пользователей кто подписан.
   *
   * @param userId
   *
   * @returns Коллекцию сериализованных пользователей
   */
  getSubscriptions(userId: string) {
    return `This action returns a #${userId} follow`;
  }
}
