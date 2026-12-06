const mongoose = require('mongoose');
const { Schema } = mongoose;
const userSchema = new Schema({ name:{type:String,required:true,trim:true}, email:{type:String,required:true,unique:true,lowercase:true,trim:true}, password:{type:String,required:true}, role:{type:String,enum:['admin','family_admin','family_member','parent','caregiver'],default:'family_member'}, family:{type:Schema.Types.ObjectId,ref:'Family'} },{timestamps:true});
const familySchema = new Schema({ name:{type:String,required:true}, createdBy:{type:Schema.Types.ObjectId,ref:'User',required:true} },{timestamps:true});
const itemSchema = new Schema({ type:{type:String,required:true,index:true}, family:{type:Schema.Types.ObjectId,ref:'Family',index:true}, createdBy:{type:Schema.Types.ObjectId,ref:'User'}, data:{type:Schema.Types.Mixed,default:{}}, status:{type:String,default:'active'}, dueAt:Date },{timestamps:true});
itemSchema.index({family:1,type:1,createdAt:-1});
const notificationSchema = new Schema({user:{type:Schema.Types.ObjectId,ref:'User',index:true},family:{type:Schema.Types.ObjectId,ref:'Family'},title:String,message:String,read:{type:Boolean,default:false},kind:String},{timestamps:true});
const invitationSchema = new Schema({name:{type:String,required:true,trim:true},email:{type:String,required:true,lowercase:true},family:{type:Schema.Types.ObjectId,ref:'Family',required:true},role:{type:String,enum:['family_member','parent'],default:'family_member'},token:{type:String,unique:true},expiresAt:Date,acceptedAt:Date},{timestamps:true});
module.exports={User:mongoose.model('User',userSchema),Family:mongoose.model('Family',familySchema),Item:mongoose.model('Item',itemSchema),Notification:mongoose.model('Notification',notificationSchema),Invitation:mongoose.model('Invitation',invitationSchema)};
