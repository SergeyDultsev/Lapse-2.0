import { Injectable } from '@nestjs/common';

@Injectable()
export class FollowService {

  /**
   * Возвращает пользователей на кого подписан.
   *
   * @param userId
   * @param targetId
   *
   * @returns Коллекцию сериализованных пользователей
   */
  changeFollowed(
      userId: string,
      targetId: string,
  ) {
    return 'This action adds a new follow';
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
