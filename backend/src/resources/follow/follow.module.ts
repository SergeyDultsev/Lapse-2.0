import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FollowService } from './follow.service';
import { FollowController } from './follow.controller';
import { UserService } from "@resources/user/user.service";

@Module({
  imports: [TypeOrmModule.forFeature([FollowModule])],
  controllers: [FollowController],
  providers: [FollowService, UserService],
})
export class FollowModule {}
