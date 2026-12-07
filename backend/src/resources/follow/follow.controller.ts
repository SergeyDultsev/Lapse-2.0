import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Param,
  UseGuards,
} from '@nestjs/common';
import { FollowService } from './follow.service';
import { JwtRefreshGuard } from '@resources/auth/guards/jwt-refresh.guard';

@Controller('follow')
export class FollowController {
  constructor(private readonly followService: FollowService) {}

  @Post()
  @UseGuards(JwtRefreshGuard)
  @HttpCode(HttpStatus.CREATED)
  create(@Param('id') userId: string, @Body() targetId: string) {
    return this.followService.changeFollowed(userId, targetId);
  }

  @Post()
  @UseGuards(JwtRefreshGuard)
  @HttpCode(HttpStatus.OK)
  delete(@Param('id') userId: string, @Body() targetId: string) {
    return this.followService.removeSubscriptions(userId, targetId);
  }

  @Get(':id/followers')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtRefreshGuard)
  findFollowers(@Param('id') userId: string) {
    return this.followService.getFollowers(userId);
  }

  @Get(':id/subscriptions')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtRefreshGuard)
  findSubscriptions(@Param('id') userId: string) {
    return this.followService.getSubscriptions(userId);
  }
}
