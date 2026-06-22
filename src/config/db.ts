/**
 * Node Module
 */
import mongoose from "mongoose";

/**
 * Custom Module
 */
import config from "./index";

/**
 * Type
 */
import type { ConnectOptions } from "mongoose";

const clientOptions: ConnectOptions = {
    dbName: "fin_track",
    appName: "Fin Track API",
    serverApi: {
        version: "1",
        strict: true,
        deprecationErrors: true,
    }
};

/**
 * Establish a connection to mongodb database.
 */

export const connectToDatabase = async():Promise<void> => {
    if(!config.DB_URL){
        throw new Error("DB URI is not defined in thie configuration");
    }

    try{
        await mongoose.connect(config.DB_URL,clientOptions);
        console.log("Connect to the database successfully",{
            uri: config.DB_URL,
            options: clientOptions,
        });
    }catch(err){
        if(err instanceof Error){
            throw err;
        }
        console.error("Error connect to databse");
    }
};

/**
 * Disconnect from database
 */
export const disconnectFromDatabase = async():Promise<void> => {
    try{
        await mongoose.disconnect();
        console.log("Disconnect from the database successfully",{
            uri: config.DB_URL,
            options: clientOptions,
        })
    }catch(err){
        if(err instanceof Error){
            throw new Error(err.message);
        }
        console.error("Error in disconnecting from the databse",err);
    }
};
