import { client, sender } from "./mailtrap.js";
import { 
    generatePasswordResetEmailHtml, 
    generateResetSuccessEmailHtml, 
    generateVerificationEmailHtml, 
    generateWelcomeEmailHtml,  
} from "./htmlEmail.js";


export const sendEmailVerification = async (email, verificationToken) => {
    const recipient = [{email}];
    const htmlContent = generateVerificationEmailHtml(verificationToken);
    
    try{
        const res = await client.send({
            from:sender,
            to:recipient,
            subject:'Verify your email ',
            html:htmlContent,
            category:'Email Verification'
        })
    }catch(error){
        console.log(error)
        throw new Error("Failed to send email verification")
    }
}


export const sendWelcomeEmail = async (email, name) => {
    const recipient = [{email}];
    const htmlContent = generateWelcomeEmailHtml(name);
    try{
        const res = await client.send({
            from:sender,
            to:recipient,
            subject:'Welcome to FoodMitra',
            html:htmlContent,
            template_variables:{
                compay_info_name:"FoodMitra",
                name:name,
            }
        })
    }catch(error){
        console.log(error)
        throw new Error("Failed to send welcome email ")
    }
}


export const sendPasswordResetEmail = async (email, resetURL) => {
    const recipient = [{email}];
    const htmlContent = generatePasswordResetEmailHtml(resetURL)
    try{
        const res = await client.send({
            from:sender,
            to:recipient,
            subject:'reset your password ',
            html:htmlContent,
            category:"Reset Password"
        })
    }catch(error){
        console.log(error)
        throw new Error("Failed to reset password ")
    }
}


export const sendResetSuccessEmail = async (email) => {
    const recipient = [{email}];
    const htmlContent = generateResetSuccessEmailHtml();
    try{
        const res = await client.send({
            from:sender,
            to:recipient,
            subject:'password reset successfully ',
            html:htmlContent,
            category:"Reset Successfully"
        })
    }catch(error){
        console.log(error)
        throw new Error("Failed to send password reset success email ")
    }
}