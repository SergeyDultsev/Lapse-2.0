import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Query,
  Patch,
  UseGuards,
  Req,
  Body,
  Delete,
} from '@nestjs/common';
import { UserService } from '@resources/user/user.service';
import { QueryDto } from '@common/dto/query-dto';
import { UpdateDto } from '@resources/user/dto/update.dto';
import { JwtGuard } from '@resources/auth/guards/jwt.guard';
import { JwtPayload } from '@resources/auth/strategies/jwt.strategy';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  @HttpCode(200)
  async findAll(@Query() query: QueryDto) {
    const users = await this.userService.getUsers(query);

    return {
      data: users,
      message: 'Users',
      statusCode: HttpStatus.OK,
    };
  }

  @Get(':id')
  @HttpCode(200)
  async findOne(@Param('id') id: string) {
    const user = await this.userService.getUser(id);

    return {
      data: user,
      message: `User ${user.username} with id ${id}`,
      statusCode: HttpStatus.OK,
    };
  }

  @Patch('/update')
  @UseGuards(JwtGuard)
  @HttpCode(200)
  async update(
    @Req() req: Request & { user: JwtPayload },
    @Body() updData: UpdateDto,
  ) {
    const user = await this.userService.updateUser(req.user.userId, updData);

    return {
      data: user,
      message: `User successful update`,
      statusCode: HttpStatus.OK,
    };
  }

  @Delete('/delete')
  @UseGuards(JwtGuard)
  @HttpCode(200)
  async delete(@Req() req: Request & { user: JwtPayload }) {
    const user = await this.userService.deleteUser(req.user.userId);

    return {
      data: user,
      message: `User successful delete`,
      statusCode: HttpStatus.OK,
    };
  }

  @Get(['/recommendation'])
  @UseGuards(JwtGuard)
  @HttpCode(200)
  async usersRecommendation(@Req() req: Request & { user: JwtPayload }) {
    const users = await this.userService.getUsersRecommendation(
      req.user.userId ?? null,
    );

    return {
      data: users,
      message: 'Users recommendation',
      statusCode: HttpStatus.OK,
    };
  }
}
