import { IsNotEmpty, IsOptional, IsString, IsDate, IsNumber } from "class-validator";

export class Assignment {
    @IsOptional()
    @IsNumber()
    public id?: number;

    @IsNotEmpty({ message: "Faculty is required" })
    @IsString()
    public faculty?: string;

    @IsNotEmpty({ message: "Semester is required" })
    @IsString()
    public semester?: string;

    @IsNotEmpty({ message: "Title is required" })
    @IsString()
    public title?: string;

    @IsNotEmpty({ message: "Description is required" })
    @IsString()
    public description?: string;

    @IsNotEmpty({ message: "Filepath is required" })
    @IsString()
    public filepath?: string;

    @IsOptional()
    @IsDate({ message: "createdAt must be a valid Date" })
    public createdAt?: Date;

    @IsNotEmpty({ message: "Role is required" })
    @IsString()
    public role?: string;

    constructor(
        id: number,
        faculty: string,
        semester: string,
        title: string,
        description: string,
        filepath: string,
        createdAt: Date,
        role: string
    ) {
        this.id = id;
        this.faculty = faculty;
        this.semester = semester;
        this.title = title;
        this.description = description;
        this.filepath = filepath;
        this.createdAt = createdAt;
        this.role = role;
    }
}
