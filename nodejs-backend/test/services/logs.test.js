const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("logs service", async () => {
  let thisService;
  let logCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("logs");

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
    assert.ok(thisService, "Registered the service (logs)");
  });

  describe("#create", () => {
    const options = {"id":"new value","timestamp":"2026-06-13T16:23:16.297Z","sourceIp":"new value","destinationIp":"new value","signature":"new value","severity":"new value","rawMessage":"new value"};

    beforeEach(async () => {
      logCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new log", () => {
      assert.strictEqual(logCreated.id, options.id);
assert.strictEqual(logCreated.timestamp.toISOString(), options.timestamp);
assert.strictEqual(logCreated.sourceIp, options.sourceIp);
assert.strictEqual(logCreated.destinationIp, options.destinationIp);
assert.strictEqual(logCreated.signature, options.signature);
assert.strictEqual(logCreated.severity, options.severity);
assert.strictEqual(logCreated.rawMessage, options.rawMessage);
    });
  });

  describe("#get", () => {
    it("should retrieve a log by ID", async () => {
      const retrieved = await thisService.Model.findById(logCreated._id);
      assert.strictEqual(retrieved._id.toString(), logCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"id":"updated value","timestamp":"2026-06-13T16:23:16.297Z","sourceIp":"updated value","destinationIp":"updated value","signature":"updated value","severity":"updated value","rawMessage":"updated value"};

    it("should update an existing log ", async () => {
      const logUpdated = await thisService.Model.findByIdAndUpdate(
        logCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(logUpdated.id, options.id);
assert.strictEqual(logUpdated.timestamp.toISOString(), options.timestamp);
assert.strictEqual(logUpdated.sourceIp, options.sourceIp);
assert.strictEqual(logUpdated.destinationIp, options.destinationIp);
assert.strictEqual(logUpdated.signature, options.signature);
assert.strictEqual(logUpdated.severity, options.severity);
assert.strictEqual(logUpdated.rawMessage, options.rawMessage);
    });
  });

  describe("#delete", async () => {
    it("should delete a log", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const logDeleted = await thisService.Model.findByIdAndDelete(logCreated._id);
      assert.strictEqual(logDeleted._id.toString(), logCreated._id.toString());
    });
  });
});