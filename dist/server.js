"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const app_1 = __importDefault(require("./app"));
let server;
const startServer = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield mongoose_1.default.connect("mongodb+srv://TotoApp:todoapp@cluster0.ptptzcl.mongodb.net/tour-management-backend?retryWrites=true&w=majority&appName=Cluster0");
        console.log("Connected to DB!!");
        server = app_1.default.listen(5001, () => {
            console.log("Server listening on port 5001");
        });
    }
    catch (error) {
        console.log(error);
    }
});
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
        server.close(() => {
            process.exit(1); //process is the server of express app
        });
    }
    process.exit(1);
});
// -Unhandled rejection error ---testing code
// Promise.reject(new Error("I forgot to catch this error"))
// -Uncaught rejection error
process.on("uncaughtException", (err) => {
    console.log("uncaught exception detected... Server is sutting downn.", err);
    if (server) {
        server.close(() => {
            process.exit(1);
        });
    }
    process.exit(1);
});
// -Uncaught rejection error--- testing code 
// throw new Error("I forgot to handle this local error")
// -Signal termination /sigtern
process.on("SIGTERM", () => {
    console.log("Signal terminaton detected... server is shutting down.");
    if (server) {
        server.close(() => {
            process.exit(1);
        });
    }
    process.exit(1);
});
