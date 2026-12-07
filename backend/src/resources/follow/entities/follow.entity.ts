import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity()
export class FollowEntity {
  @PrimaryGeneratedColumn('uuid')
  followId: string;

  @Column('uuid')
  userId: string;

  @Column('uuid')
  targetId: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
