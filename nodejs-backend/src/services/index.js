const logs = require("./logs/logs.service.js");
const aiInsights = require("./aiInsights/aiInsights.service.js");
// ~cb-add-require-service-name~

// eslint-disable-next-line no-unused-vars
module.exports = function (app) {
  app.configure(logs);
  app.configure(aiInsights);
    // ~cb-add-configure-service-name~
};
