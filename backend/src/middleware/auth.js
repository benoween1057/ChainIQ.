const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'secret';
function requireAuth(req,res,next){
  const h=req.headers['authorization'];
  if(!h) return res.status(401).json({error:'Missing token'});
  try{
    const token=h.split(' ')[1];
    const payload=jwt.verify(token,JWT_SECRET);
    req.user=payload;
    next();
  }catch(e){res.status(401).json({error:'Invalid token'});}
}
module.exports={requireAuth};
