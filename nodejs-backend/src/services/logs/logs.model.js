
    module.exports = function (app) {
        const modelName = "logs";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            id: { type:  String , maxLength: 150, index: true, trim: true, comment: "_id, p, false, true, true, true, true, true, true, , , , ," },
timestamp: { type: Date, comment: "timestamp, p_date, false, true, true, true, true, true, true, , , , ," },
sourceIp: { type:  String , default: "", comment: "source_ip, p, false, true, true, true, true, true, true, , , , ," },
destinationIp: { type:  String , comment: "destination_ip, p, false, true, true, true, true, true, true, , , , ," },
signature: { type:  String , comment: "signature, p, false, true, true, true, true, true, true, , , , ," },
severity: { type:  String , comment: "severity, p, false, true, true, true, true, true, true, , , , ," },
rawMessage: { type:  String , comment: "raw_message, p, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };