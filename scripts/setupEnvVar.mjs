import fs from "fs";
import { randomBytes } from "crypto";
import path from "path";
import speakeasy from "speakeasy";
import * as log from "./utils/logger.mjs"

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
      log.error("Command not found. Use 'env', 'jwt', or 'otp'");
      process.exit(1);
  }
}

function setupEnv() {
  log.header("Environment Setup");

  if (fs.existsSync(ENV_FILE)) {
    log.warning(".env file already exists. Skipping setup.");
    process.exit(0);
  }

  if (!fs.existsSync(ENV_EXAMPLE_FILE)) {
    log.error(".env.example not found! Cannot proceed.");
    process.exit(1);
  }

  fs.copyFileSync(ENV_EXAMPLE_FILE, ENV_FILE);
  log.success("Created .env from .env.example");

  setupJwtKey();
  setupOTPSecret();
}

function setupJwtKey() {
  log.step(1, "Generating JWT secret...");
  updateEnvVariable("BETTER_AUTH_SECRET", randomBytes(32).toString("hex"));
  log.success("JWT secret has been set successfully.");
}

function setupOTPSecret() {
  log.step(2, "Generating OTP secret...");
  const otpSecret = speakeasy.generateSecret({ length: 20 }).base32;
  updateEnvVariable("OTP_SECRET", otpSecret);
  log.success("OTP secret has been set successfully.");
}

function updateEnvVariable(key, value) {
  if (!fs.existsSync(ENV_FILE)) {
    log.error(".env file not found! Run 'node script.js env' first.");
    process.exit(1);
  }

  const envData = fs.readFileSync(ENV_FILE, "utf8").split(/\r?\n/);
  const index = envData.findIndex((line) => line.startsWith(`${key}=`));
  const newEntry = `${key}=${value}`;

  if (index >= 0) {
    envData[index] = newEntry;
  } else {
    envData.push(newEntry);
  }

  fs.writeFileSync(ENV_FILE, envData.join("\n"));
  log.info(`Updated ${key} in .env`);
}

main();
