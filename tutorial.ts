// let id: number = 5;
// let company: string = "Acme Corp";
// let isPublished: boolean = true;

// let ids: number[] = [1, 2, 3, 4, 5];

// //* ``** Only use the "any" type on extreme scenarios when you don't know the type
// let x: any = "Pedro";
// let xArr: any[] = ["Pedro", 0, true];

// const concatenateValues = (a: string, b: string): string => a + b;

// console.log(concatenateValues("Howdy ", "Turds"));
// console.log(concatenateValues("5", "10"));

//* ``** Interfaces are used for objects
// interface UserInterface {
//   id: number;
//   name: string;
//   age?: number;
//   greet(message: string): void;
// }

// const User: UserInterface = {
//   id: 2,
//   name: "Pedro",
//   //   age: 22,
//   greet(message) {
//     console.log(message);
//   },
// };

// User.greet("Howdy");

// !User.age ? console.log("No age of the user") : console.log(User.age);

//* ``** A union
// type IDFieldType = string | number;

// const printID = (id: IDFieldType) => {
//   console.log("id:", id);
// };

// printID(651844354121);

// interface BusinessPartner {
//   name: string;
//   creditScore: number;
// }

// interface UserIdentity {
//   id: number;
//   email: string;
// }

// //* ``** An intersection
// type Employee = BusinessPartner & UserIdentity;

// const signContract = (employee: Employee): void => {
//   console.log(
//     `Contract signed by ${employee.name} with email: ${employee.email}`
//   );
// };

// signContract({
//   name: "Pedro",
//   creditScore: 800,
//   id: 34,
//   email: "pedro@gmail.com",
// });

//* ``** unauthorized, user doesn't exist, wrong credentials, internal
//* ``** Enums
// enum LoginError {
//   Unauthorized = "unauthorized",
//   NoUser = "no user",
//   WrongCredentials = "wrong credentials",
//   Internal = "internal",
// }

// const printErrorMsg = (error: LoginError) => {
//   if (error === LoginError.Unauthorized) {
//     console.log("User not authorized");
//   } else if (error === LoginError.NoUser) {
//     console.log("No user was found with that username");
//   } else if (error === LoginError.WrongCredentials) {
//     console.log("Wrong username/password combination");
//   } else {
//     console.log("Internal Error");
//   }
// };

// printErrorMsg(LoginError.NoUser);

// //* ``** Generics
// class StorageContainer<T> {
//   private contents: T[];

//   constructor() {
//     this.contents = [];
//   }

//   addItem(item: T): void {
//     this.contents.push(item);
//   }

//   getItem(idx: number): T | undefined {
//     return this.contents[idx];
//   }
// }

// const usernames = new StorageContainer<string>();
// usernames.addItem("pedrotech");
// usernames.addItem("echobr");

// console.log(usernames.getItem(0));

// const friendCount = new StorageContainer<number>();
// friendCount.addItem(23);
// friendCount.addItem(578);

// console.log(friendCount.getItem(0));

//* ``** readonly
interface Employee {
  readonly employeeId: number;
  readonly startDate: Date;

  name: string;
  department: string;
}

const employee: Employee = {
  employeeId: 123,
  startDate: new Date(),
  name: "Pedro",
  department: "Finance",
};

employee.name = "Jessica";

console.log(employee);
