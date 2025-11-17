export class User{
    public id?:number;
    public name?:String;
    public address?:string;
    public age?:number;
    public email?:string;

    constructor(id:number,name:string,address:string,age:number,email:string){
        this.id=id;
        this.name=name;
        this.address=address;
        this.age=age;
        this.email=email;
    }
}