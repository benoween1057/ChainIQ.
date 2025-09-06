const { init } = require('../../src/serverless-init');
const { createTransaction } = require('../../src/controllers/transactionController');
const { requireAuth } = require('../../src/middleware/auth');
module.exports = async (req,res)=>{
  await init();
  if(req.method==='POST') return createTransaction(req,res);
  res.status(405).json({error:'Method not allowed'});
}
