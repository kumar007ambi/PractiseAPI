import mongoose from "mongoose";
import { DB_NAME } from "../constant.js"
import dns from "dns";

const connectDB = async () => {
    try {
        const uri = process.env.MONGODB_URI+DB_NAME;
        if (!uri) throw new Error('MONGODB_URI environment variable is not set');

        if (uri.startsWith('mongodb+srv://')) {
            // Force public DNS servers as a fallback for SRV lookups (helps in restricted networks)
            try {
                dns.setServers(['8.8.8.8', '1.1.1.1']);
            } catch (dnsErr) {
                // non-fatal — continue and let mongoose surface any errors
            }
        }

        const connectionInstance = await mongoose.connect(uri);
        console.log(`\n MongoDB connected !! DB HOST: ${connectionInstance.connection.host}`);
    } catch (error) {
        console.log("MONGODB connection FAILED ", error);
        process.exit(1)
    }
}

export default connectDB;