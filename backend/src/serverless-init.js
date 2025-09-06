const { connectMongo, mongoose } = require('./db');

let isInit = false;

async function init() {
  if (isInit && mongoose.connection && mongoose.connection.readyState === 1) return;
  await connectMongo();
  isInit = true;
}

module.exports = { init };
