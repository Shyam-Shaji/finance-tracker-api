/**
 * Node Modules
 */
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import compression from 'compression';
import helmet from 'helmet';

/**
 * Custom Modules
 */
import config from './config';
import { createGlobalLimiter } from './lib/express_rate_limit';
import { connectToDatabase, disconnectFromDatabase } from './config/db';
import { connectRedis, disconnectRedis } from './config/redis';

/**
 * Router
 */

import v1Routes from './routes';
import { errorHandler } from './middlewares/error.middleware';

/**
 * types
 */
import type { CorsOptions } from 'cors';

const app = express();

/** Config CORS */
const corsOptions: CorsOptions = {
    origin(origin,callback){
        if(
            config.NODE_ENV === "development"||
            !origin ||
            config.WHITELIST_ORIGINS.includes(origin)
        ){
            callback(null,true);
        }else{
            callback(
                new Error(`CORS Error ${origin} is not allowed by CORS`),
                false
            );
            console.log(`CORS Error ${origin} is not allowed by CORS`);
        }
    },
    credentials: true,
}

/** Apply cors middleware */
app.use(cors(corsOptions));

app.use(express.json());

app.use(express.urlencoded({extended:true}));

app.use(cookieParser());

app.use(compression({
    threshold: 1024,
})
);

app.use(helmet());

// Rate limiter is registered after Redis connects (see startup block below)

app.use('/api/v1',v1Routes);

app.use(errorHandler);

if (config.NODE_ENV !== 'test') {
    (async()=>{
        try{
            await connectToDatabase();
            await connectRedis();
            // Register rate limiter AFTER Redis is connected
            app.use(createGlobalLimiter());
            app.listen(config.PORT,()=>{
                console.log(`Server is running on port http://localhost:${config.PORT}`);
            });
        }catch(error){
            console.error("Failed to start the server",error);
            if(config.NODE_ENV === "production"){
                process.exit(1);
            }
        }
    })();
}

const handleServerShutDown = async()=>{
    try {
        await disconnectFromDatabase();
        await disconnectRedis();
        console.log("Server SHUTDOWN!!!");
        process.exit(0);
    }catch(error){
        console.error("Error during server SHUTDOWN",error);
    }
};

process.on('SIGTERM',handleServerShutDown);
process.on('SIGINT',handleServerShutDown);

export { app as server };
