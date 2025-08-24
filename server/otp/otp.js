import crypto from 'crypto';
export const  generateStrongOtp=(length)=>{
return crypto.randomBytes(length).toString('base64').replace(/[^A-Za-z0-9]/g,'').slice(0,length);
}