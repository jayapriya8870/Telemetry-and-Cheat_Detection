//database create
use telemetryDB
db.createCollection("playerData", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["playerId", "username", "score", "accuracy"],
      properties: {
        playerId: { bsonType: "int" },
        username: { bsonType: "string" },
        score: { bsonType: "int" },
        actionsPerMinute: { bsonType: "int" },
        accuracy: { bsonType: "int" },
        suspicious: { bsonType: "bool" }
      }
    }
  }
})

//insertion
db.playerData.insertMany([
  { playerId: 1, username: "JP", score: 1200, actionsPerMinute: 60, accuracy: 85, suspicious: false },
  { playerId: 2, username: "Pro", score: 5000, actionsPerMinute: 300, accuracy: 99, suspicious: true },
  { playerId: 3, username: "Noob", score: 900, actionsPerMinute: 40, accuracy: 70, suspicious: false },
  { playerId: 4, username: "Flash", score: 4800, actionsPerMinute: 280, accuracy: 97, suspicious: true },
  { playerId: 5, username: "Shadow", score: 2000, actionsPerMinute: 100, accuracy: 88, suspicious: false },
  { playerId: 6, username: "Ghost", score: 5100, actionsPerMinute: 310, accuracy: 99, suspicious: true }
])

//crud opertion

//read
db.playerData.find()

//update
db.playerData.updateOne(
  { playerId: 1 },
  { $set: { score: 1500 } }
)

//delete
db.playerData.deleteOne({ playerId: 6 })

//verification
db.playerData.find({ suspicious: true })

//validation

db.runCommand({
  collMod: "playerData",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["playerId", "username", "score"],
      properties: {
        playerId: { bsonType: "int" },
        username: { bsonType: "string" },
        score: { bsonType: "int", minimum: 0 }
      }
    }
  }
})
