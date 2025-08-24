import {transporter} from '../nodemailer/nodemailer.js';
import {generateStrongOtp} from '../otp/otp.js';

export const  signIn=async({email})=>{

const otp=generateStrongOtp(12);

try{
    await transporter.sendMail({
        from:process.env.EMAIL_USER,
        to:email,
        subject:'Your OTP Code',
        text:`Your OTP is :${otp}`
    })
    return {
        success:true,
        message:'OTP sent successfully'
    }
}
catch(err){
    return {
        success:false,
        message:"Error happened while sending OTP"
    }
}
}