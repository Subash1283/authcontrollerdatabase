import { 
  IsNotEmpty, 
  IsNumber, 
  IsOptional, 
  IsPositive, 
  IsString, 
  MinLength 
} from "class-validator";

export class LogBook {

  @IsOptional()
  @IsNumber()
  id?: number;

  @IsNumber()
  @IsPositive({ message: "Unit must be positive" })
  unit_number?: number;
  
  @IsNotEmpty({ message: "Topic must not be empty" })
  @IsString({ message: "Topic must be string" })
  @MinLength(3, { message: "Topic must be more than 3 characters" })
  topic?: string;

  @IsString({ message: "Teaching activities must be string" })
  teaching_learning_activities!: string;

  @IsString()
  teaching_materials?: string;

  @IsNumber()
  @IsPositive({ message: "Number must be positive" })
  
  number_of_present_students?: number;

  @IsOptional()
  @IsString()
  remarks?: string;

  createdAt?: Date;

  constructor(
    id: number,
    unit_number: number,
    topic: string,
    teaching_learning_activities: string,
    teaching_materials: string,
    number_of_present_students: number,
    remarks: string,
    createdAt: Date
  ) {
    this.id = id;
    this.unit_number = unit_number;
    this.topic = topic;
    this.teaching_learning_activities = teaching_learning_activities;
    this.teaching_materials = teaching_materials;
    this.number_of_present_students = number_of_present_students;
    this.remarks = remarks;
    this.createdAt = createdAt;
  }
}
