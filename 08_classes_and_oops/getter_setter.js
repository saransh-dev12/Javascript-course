class User {
    constructor(email, password){
        this.email = email;
        this.password = password;

    }


    get email(){
        return this._email.toUpperCase()
    }
    set email(value){
         this._email = value
    }

    get password(){
        return `${this._password}saransh`
    }

    set password(value){
        this._password = value.toUpperCase();
    }


}

const saransh = new User("s@saransh.ai", "abc")
console.log(saransh.password);
console.log(saransh.email);
