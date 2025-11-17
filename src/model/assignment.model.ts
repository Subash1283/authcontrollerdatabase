export class Assignment{
    public id?:number;
    public faculty?:string;
    public semester?:string;
    public title?:string;
    public description?:string;
    public filepath?:string;
    public createdAt?:Date;
    
    constructor(id:number,faculty:string,semester:string,title:string,description:string,filepath:string,createdAt:Date){
        this.id=id;
        this.faculty=faculty;
        this.semester=semester;
        this.title=title;
        this.description=description;
        this.filepath=filepath;
        this.createdAt=createdAt;

    }
}