import { Controller, Get, Post, Param } from '@nestjs/common';
import { FollowService } from './follow.service';

@Controller('follow')
export class FollowController {
  constructor(private readonly followService: FollowService) {}

  // TODO: Сделать targetId
  @Post()
  create(@Param('id') userId: string) {
    return this.followService.changeFollowed(userId);
  }

  @Get(':id')
  findFollowers(@Param('id') userId: string) {
    return this.followService.getFollowers(userId);
  }

  @Get(':id')
  findSubscriptions(@Param('id') userId: string) {
    return this.followService.getSubscriptions(userId);
  }
}
