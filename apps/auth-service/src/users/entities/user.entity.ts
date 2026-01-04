import {Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn} from 'typeorm';

@Entity('users')
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({unique: true, nullable: true})
    email: string;

    @Column({nullable: true, select: false})
    password?: string;

    @Column({nullable: true, name: 'display_name'})
    displayName: string;

    // OAuth alanları
    @Column({nullable: true})
    googleId?: string;

    @Column({nullable: true})
    githubId?: string;

    @Column({nullable: true})
    avatarUrl?: string;

    @Column()
    lastLoginAt: Date;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}