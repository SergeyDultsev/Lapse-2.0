import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FollowService } from './follow.service';
import { FollowController } from './follow.controller';
import { FollowEntity } from '@resources/follow/entities/follow.entity';
import { UserEntity } from '@resources/user/entites/user.entity';
import { UserModule } from '@resources/user/user.module';

@Module({
  imports: [TypeOrmModule.forFeature([FollowEntity, UserEntity]), UserModule],
  controllers: [FollowController],
  providers: [FollowService],
})
export class FollowModule {}
