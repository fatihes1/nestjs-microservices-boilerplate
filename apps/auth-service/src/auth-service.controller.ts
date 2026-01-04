import {Controller, Post, UseGuards, Request, Body, Get} from '@nestjs/common';
import {AuthService} from "./auth/auth.service";
import {UsersService} from "./users/users.service";
import {LocalAuthGuard} from "./auth/guards/local-auth.guard";
import {AuthGuard} from "@nestjs/passport";

@Controller('auth')
export class AuthServiceController {
    constructor(
        private authService: AuthService,
        private usersService: UsersService
    ) {
    }

    @Post('register')
    async register(@Body() createUserDto: any) {
        return this.usersService.create(createUserDto);
    }

    @UseGuards(LocalAuthGuard)
    @Post('login')
    async login(@Request() req: any) {
        return this.authService.login(req.user);
    }

    @Get('google')
    @UseGuards(AuthGuard('google'))
    async googleAuth(@Request() req: any) {
    }

    @Get('google/callback')
    @UseGuards(AuthGuard('google'))
    async googleAuthRedirect(@Request() req: any) {
        return this.authService.login(req.user);
    }
}