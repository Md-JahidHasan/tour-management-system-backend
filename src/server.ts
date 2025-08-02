/* eslint-disable no-console */
import { Server } from "http";
import mongoose from "mongoose";
import app from "./app";
import { envVars } from "./app/config/env";





let server: Server;




const startServer = async () => {
  try {
     
    
     await mongoose.connect(
       envVars.DB_URL
     );

    
     console.log("Connected to DB!!");

     server = app.listen(envVars.PORT, () => {
   
       console.log(`Server listening on port: ${envVars.PORT}`);
     });
   } catch (error) {
   
    console.log(error);
    
   }
}



startServer();

/*/ *********
-Unhandled rejection error
-Uncaught rejection error
-Signal termination /sigtern
// */

// -Unhandled rejection error
process.on("uncaughtException", (err) => {
  console.log("Unhandled rejecton detected.. Server is sutting down.", err);

  if (server) {
     server.close(() => {    //server is the server of express app
      process.exit(1)       //process is the server of express app
    })
  }
  process.exit(1)
  
})
// -Unhandled rejection error ---testing code
// Promise.reject(new Error("I forgot to catch this error"))






// -Uncaught rejection error
process.on("uncaughtException", (err) => {
  console.log("uncaught exception detected... Server is sutting downn.", err);

  if (server) {
    server.close(() => {
      process.exit(1)
    })
  }
  process.exit(1)
  
})

// -Uncaught rejection error--- testing code 
// throw new Error("I forgot to handle this local error")




// -Signal termination /sigtern
process.on("SIGTERM", () => {

  console.log("Signal terminaton detected... server is shutting down.");
  
  if (server) {
    server.close(() => {
      process.exit(1)
    })
  }
  process.exit(1)
})