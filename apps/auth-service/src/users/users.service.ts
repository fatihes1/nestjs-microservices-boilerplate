import {Injectable} from '@nestjs/common';
import {InjectRepository} from '@nestjs/typeorm';
import {Repository} from 'typeorm';
import {User} from './entities/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,
    ) {
    }

    async create(userData: Partial<User>): Promise<User> {
        if (userData.password) {
            const salt = await bcrypt.genSalt();
            userData.password = await bcrypt.hash(userData.password, salt);
        }
        const newUser = this.userRepository.create(userData);
        return this.userRepository.save(newUser);
    }

    async findOneByEmail(email: string): Promise<User | null> {

        return this.userRepository.findOne({
            where: {email},
            select: ['id', 'email', 'password', 'displayName']
        });
    }

    async findOrCreateOAuth(profile: any): Promise<User> {
        const {email, googleId, githubId, displayName, avatarUrl} = profile;

        let user = await this.userRepository.findOne({where: {email}});

        if (!user) {
            user = this.userRepository.create({
                email,
                googleId,
                githubId,
                displayName,
                avatarUrl,
            });
            return this.userRepository.save(user);
        }

        return user;
    }
}