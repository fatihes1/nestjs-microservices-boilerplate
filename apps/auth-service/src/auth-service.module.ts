import {Module} from '@nestjs/common';
import {AuthServiceController} from './auth-service.controller';
import {AuthServiceService} from './auth-service.service';
import {ConfigModule, ConfigService} from "@nestjs/config";
import {TypeOrmModule} from "@nestjs/typeorm";
import {User} from "./users/entities/user.entity";
import {UsersModule} from './users/users.module';
import {AuthService} from "./auth/auth.service";
import {JwtStrategy} from "./auth/strategies/jwt.strategy";
import {LocalStrategy} from "./auth/strategies/local.strategy";
import {JwtModule} from "@nestjs/jwt";

@Module({
    imports: [
        ConfigModule.forRoot({isGlobal: true}),
        TypeOrmModule.forRootAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (config: ConfigService) => ({
                type: 'postgres',
                url: config.get('DATABASE_URL'),
                entities: [User],
                synchronize: true,
            }),
        }),
        TypeOrmModule.forFeature([User]),
        UsersModule,
        JwtModule.register({
            secret: process.env.JWT_SECRET || 'gizli-anahtar',
            signOptions: { expiresIn: '1h' },
        }),
    ],
    controllers: [AuthServiceController],
    providers: [
        AuthService,
        LocalStrategy,
        JwtStrategy
    ],
})
export class AuthServiceModule {
}
