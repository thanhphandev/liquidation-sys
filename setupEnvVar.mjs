import fs from "fs";
import { randomBytes } from "crypto";
import path from "path";
import speakeasy from "speakeasy";

const ENV_FILE = path.resolve(process.cwd(), ".env");
const ENV_EXAMPLE_FILE = path.resolve(process.cwd(), ".env.example");

function main() {
  const command = process.argv[2];

  switch (command) {
    case "env":
      setupEnv();
      break;
    case "jwt":
      setupJwtKey();
      break;
    case "otp":
      setupOTPSecret();
      break;
    default:
      console.error("❌ Command not found. Use 'env', 'jwt', or 'otp'");
      process.exit(1);
  }
}

function setupEnv() {
  if (fs.existsSync(ENV_FILE)) {
    console.warn("⚠️ .env file already exists. Skipping setup.");
    process.exit(0);
  }

  if (!fs.existsSync(ENV_EXAMPLE_FILE)) {
    console.error("❌ .env.example not found! Cannot proceed.");
    process.exit(1);
  }

  fs.copyFileSync(ENV_EXAMPLE_FILE, ENV_FILE);
  console.log("✅ Created .env from .env.example");

  setupJwtKey();
  setupOTPSecret();
}

function setupJwtKey() {
  updateEnvVariable("BETTER_AUTH_SECRET", randomBytes(32).toString("hex"));
  console.log("✅ JWT secret has been set successfully.");
}

function setupOTPSecret() {
  const otpSecret = speakeasy.generateSecret({ length: 20 }).base32;
  updateEnvVariable("OTP_SECRET", otpSecret);
  console.log("✅ OTP secret has been set successfully.");
}

function updateEnvVariable(key, value) {
  if (!fs.existsSync(ENV_FILE)) {
    console.error(`❌ .env file not found! Run 'node script.js env' first.`);
    process.exit(1);
  }

  const envData = fs.readFileSync(ENV_FILE, "utf8").split(/\r?\n/);
  const index = envData.findIndex(line => line.startsWith(`${key}=`));
  const newEntry = `${key}=${value}`;

  if (index >= 0) {
    envData[index] = newEntry;
  } else {
    envData.push(newEntry);
  }

  fs.writeFileSync(ENV_FILE, envData.join("\n"));
}
main();
