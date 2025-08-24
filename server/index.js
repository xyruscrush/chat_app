import express from "express";
import {schema}  from "./schema/schema.js";
import { createHandler } from "graphql-http/lib/use/express";
import {root} from "./resolver/root.js";
import dotenv from 'dotenv';
dotenv.config();
const app=express();
app.all("/graphql",createHandler({
    schema,
    rootValue:root,
    graphiql:true,
})   
);
app.listen("8000",()=>{
   console.log("Server is running")
})
