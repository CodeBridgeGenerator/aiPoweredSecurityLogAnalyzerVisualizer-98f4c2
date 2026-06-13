const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("aiInsights service", async () => {
  let thisService;
  let aiInsightCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("aiInsights");

    // Create users here
    usersServiceResults = await app.service("users").Model.create(usersRefData);
    users = {
      createdBy: usersServiceResults[0]._id,
      updatedBy: usersServiceResults[0]._id,
    };
  });

  after(async () => {
    if (usersServiceResults) {
      await Promise.all(
        usersServiceResults.map((i) =>
          app.service("users").Model.findByIdAndDelete(i._id)
        )
      );
    }
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (aiInsights)");
  });

  describe("#create", () => {
    const options = {"id":"new value","logId":"new value","attackType":"new value","confidenceScore":23,"explanation":"new value","remediation":"new value"};

    beforeEach(async () => {
      aiInsightCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new aiInsight", () => {
      assert.strictEqual(aiInsightCreated.id, options.id);
assert.strictEqual(aiInsightCreated.logId, options.logId);
assert.strictEqual(aiInsightCreated.attackType, options.attackType);
assert.strictEqual(aiInsightCreated.confidenceScore, options.confidenceScore);
assert.strictEqual(aiInsightCreated.explanation, options.explanation);
assert.strictEqual(aiInsightCreated.remediation, options.remediation);
    });
  });

  describe("#get", () => {
    it("should retrieve a aiInsight by ID", async () => {
      const retrieved = await thisService.Model.findById(aiInsightCreated._id);
      assert.strictEqual(retrieved._id.toString(), aiInsightCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"id":"updated value","logId":"updated value","attackType":"updated value","confidenceScore":100,"explanation":"updated value","remediation":"updated value"};

    it("should update an existing aiInsight ", async () => {
      const aiInsightUpdated = await thisService.Model.findByIdAndUpdate(
        aiInsightCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(aiInsightUpdated.id, options.id);
assert.strictEqual(aiInsightUpdated.logId, options.logId);
assert.strictEqual(aiInsightUpdated.attackType, options.attackType);
assert.strictEqual(aiInsightUpdated.confidenceScore, options.confidenceScore);
assert.strictEqual(aiInsightUpdated.explanation, options.explanation);
assert.strictEqual(aiInsightUpdated.remediation, options.remediation);
    });
  });

  describe("#delete", async () => {
    it("should delete a aiInsight", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const aiInsightDeleted = await thisService.Model.findByIdAndDelete(aiInsightCreated._id);
      assert.strictEqual(aiInsightDeleted._id.toString(), aiInsightCreated._id.toString());
    });
  });
});