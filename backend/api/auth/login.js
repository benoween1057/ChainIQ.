const { init } = require('../../src/serverless-init');
const { login } = require('../../src/controllers/authController');
module.exports = async (req,res)=>{
  await init();
  if(req.method==='POST') return login(req,res);
  res.status(405).json({error:'Method not allowed'});
}
