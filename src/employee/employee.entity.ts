import { Entity, Column, ObjectIdColumn } from 'typeorm';
import { IsDate, IsNumber, IsNotEmpty, Validate } from 'class-validator';
import { IsBeforeConstraint } from './validators/is-before.validator';

@Entity('employees')
export class Employee {
  @ObjectIdColumn()
  id: string;

  @Column()
  @IsNotEmpty()
  @IsDate()
  @Validate(IsBeforeConstraint, ['endTime'])
  startTime: Date;

  @Column()
  @IsNotEmpty()
  @IsDate()
  endTime: Date;

  @Column()
  @IsNotEmpty()
  @IsNumber()
  hourlyRate: number;
}
