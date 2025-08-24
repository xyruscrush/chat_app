
import { buildSchema } from "graphql";


export const schema = buildSchema(`
    type OTP{
    success:Boolean
     message:String
     }
    type User {
        Username:String
        Phone_Number:String
        password:String
      }
    type Query{
     hello:String
     users:[User]
    }
    type Mutation{
    signIn(email:String!):OTP
    }
        `);
