import {
    PrimaryGeneratedColumn,
    CreateDateColumn,
    UpdateDateColumn,
} from 'typeorm';

export class Follow {
    @PrimaryGeneratedColumn('uuid')
    followId: string;

    @PrimaryGeneratedColumn('uuid')
    userId: string;

    @PrimaryGeneratedColumn('uuid')
    targetId: string;

    @CreateDateColumn({ type: 'timestamp' })
    createdAt: Date;

    @UpdateDateColumn({ type: 'timestamp' })
    updatedAt: Date;
}
