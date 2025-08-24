import  {signIn} from "./signIn.js";
const users=[];
users.push({
  Username:"Parvez",
  Phone_Number:"8945870015",
  password:"Keo2chi3#"

})
export const root={
 hello:()=>"Hello from GraphQl",
 users:()=>users,
 signIn:signIn,
}
