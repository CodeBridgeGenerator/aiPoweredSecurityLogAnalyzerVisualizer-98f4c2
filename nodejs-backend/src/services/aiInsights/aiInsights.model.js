
    module.exports = function (app) {
        const modelName = "ai_insights";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            id: { type:  String , maxLength: 150, index: true, trim: true, comment: "_id, p, false, true, true, true, true, true, true, , , , ," },
logId: { type:  String , comment: "log_id, p, false, true, true, true, true, true, true, , , , ," },
attackType: { type:  String , comment: "attack_type, p, false, true, true, true, true, true, true, , , , ," },
confidenceScore: { type: Number, max: 10000000, comment: "confidence_score, p_number, false, true, true, true, true, true, true, , , , ," },
explanation: { type:  String , comment: "explanation, p, false, true, true, true, true, true, true, , , , ," },
remediation: { type:  String , comment: "remediation, p, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };