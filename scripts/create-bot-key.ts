import "dotenv/config";
import { auth, clientMongoDB } from "../src/lib/auth";

async function main() {
    try {
        const db = clientMongoDB.db();
        const user = await db.collection("user").findOne({});

        if (!user) {
            console.error("❌ No users found in database. Please sign up first.");
            process.exit(1);
        }

        console.log(`Creating API key for user: ${user.email} (${user._id})`);

        // Create API Key using better-auth
        // Note: verify if permissions object structure is correct based on plugin config
        const result = await auth.api.createApiKey({
            body: {
                name: "Telegram Bot",
                userId: user._id.toString()
            }
        });

        console.log("\n✅ API Key Created Successfully!");
        console.log(`🔑 Key: ${result.key}`);
        console.log("\n⚠️  ACTION REQUIRED: Copy the key above and add it to your .env file:");
        console.log(`BOT_API_KEY=${result.key}`);

    } catch (e) {
        console.error("❌ Error creating key:", e);
    } finally {
        // Force close connection
        await clientMongoDB.close();
        process.exit(0);
    }
}

main();
