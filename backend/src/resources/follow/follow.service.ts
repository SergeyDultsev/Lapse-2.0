import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from '@resources/user/entites/user.entity';
import { UserService } from '@resources/user/user.service';
import { FollowEntity } from '@resources/follow/entities/follow.entity';

@Injectable()
export class FollowService {
  constructor(
    @InjectRepository(FollowEntity)
    private followRepository: Repository<FollowEntity>,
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
  async changeFollowed(userId: string, targetId: string) {
    if (userId === targetId) {
      throw new HttpException(
        'You cannot subscribe to yourself',
        HttpStatus.BAD_REQUEST,
      );
    }

    const targetUser = await this.userRepository.findOne({
      where: {
        userId: targetId,
      },
    });

    if (!targetUser) {
      throw new HttpException('Target user not found', HttpStatus.NOT_FOUND);
    }

    const isFollowed = await this.followRepository.findOne({
      where: { userId: userId, targetId: targetId },
    });

    if (isFollowed) {
      throw new HttpException(
        'The user has already been followed',
        HttpStatus.BAD_REQUEST,
      );
    }

    const newFollowed = this.followRepository.create({
      userId: userId,
      targetId: targetId,
    });

    await this.followRepository.save(newFollowed);

    return this.userService.sanitizeUser(targetUser);
  }

  /**
   * Удаляет пользователя из подписок.
   *
   * @param userId
   * @param targetId
   *
   * @returns Удаленный пользователь
   */
  async removeSubscriptions(userId: string, targetId: string) {
    const targetUser = await this.userRepository.findOne({
      where: {
        userId: targetId,
      },
    });

    if (!targetUser) {
      throw new HttpException('Target user not found', HttpStatus.NOT_FOUND);
    }

    const deleteFollow = await this.followRepository.delete({
      userId: userId,
      targetId: targetId,
    });

    if (!deleteFollow.affected) {
      throw new HttpException(
        'You are not subscribed to this user',
        HttpStatus.BAD_REQUEST,
      );
    }

    return this.userService.sanitizeUser(targetUser);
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
