import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

let mongoServer: MongoMemoryServer;

beforeAll(async () => {
    //create in-memory MongoDB server
     mongoServer = await MongoMemoryServer.create();
    const mongoUri = mongoServer.getUri();

    //connect mongoose
    await mongoose.connect(mongoUri);
    console.log("✅ Test MongoDB connected (in-memory)");
});

afterAll(async () => {
    //close Mongoose connection
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();

    //stop MongoDB memory server
    await mongoServer.stop();

    console.log("🛑 Test MongoDB connection closed");

});

afterEach(async()=>{
    const collections = mongoose.connection.collections;
    for(const key in collections){
        const collection = collections[key];
        await collection.deleteMany({});
    }
});