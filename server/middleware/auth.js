const jwt=require('jsonwebtoken');
const {User}=require('../models');
async function auth(req,res,next){try{const token=req.cookies.kin_session||req.get('authorization')?.replace(/^Bearer /,'');if(!token)return res.status(401).json({error:'Please sign in.'});const decoded=jwt.verify(token,process.env.JWT_SECRET);const user=await User.findById(decoded.sub).select('-password');if(!user)return res.status(401).json({error:'Session expired.'});req.user=user;next()}catch(e){res.status(401).json({error:'Session expired. Please sign in again.'})}}
function allow(...roles){return(req,res,next)=>roles.includes(req.user.role)?next():res.status(403).json({error:'You do not have permission to do that.'})}
module.exports={auth,allow};
