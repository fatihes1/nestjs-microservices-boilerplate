import {Test, TestingModule} from '@nestjs/testing';
import {AuthServiceController} from './auth-service.controller';
import {AuthService} from './auth/auth.service';
import {UsersService} from './users/users.service';
import {UnauthorizedException} from '@nestjs/common';

describe('AuthServiceController', () => {
    let controller: AuthServiceController;
    let authService: AuthService;
    let usersService: UsersService;

    const mockUser = {
        id: 'uuid-123',
        email: 'test@example.com',
        displayName: 'Test User',
    };

    const mockAuthResponse = {
        access_token: 'mock-jwt-token',
        user: mockUser,
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [AuthServiceController],
            providers: [
                {
                    provide: AuthService,
                    useValue: {
                        login: jest.fn().mockResolvedValue(mockAuthResponse),
                    },
                },
                {
                    provide: UsersService,
                    useValue: {
                        create: jest.fn().mockResolvedValue(mockUser),
                    },
                },
            ],
        }).compile();

        controller = module.get<AuthServiceController>(AuthServiceController);
        authService = module.get<AuthService>(AuthService);
        usersService = module.get<UsersService>(UsersService);
    });

    it('should be defined', () => {
        expect(controller).toBeDefined();
    });

    describe('register', () => {
        it('should create a new user', async () => {
            const dto = {email: 'test@example.com', password: 'password123'};
            const result = await controller.register(dto);

            expect(usersService.create).toHaveBeenCalledWith(dto);
            expect(result).toEqual(mockUser);
        });
    });

    describe('login', () => {
        it('should return a JWT token on successful login', async () => {
            const req = {user: mockUser};
            const result = await controller.login(req);

            console.log('Login Result:', result);
            expect(authService.login).toHaveBeenCalledWith(mockUser);
            expect(result).toEqual(mockAuthResponse);
        });
    });

});