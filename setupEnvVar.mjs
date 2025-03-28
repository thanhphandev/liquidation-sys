import fs from "node:fs";
import { randomBytes } from "node:crypto";

const param = process.argv;

switch(param[2]) {
  case "env": 
      setupEnv();
      break;
  case "jwt": 
      setupJwtKey();
      break;
  default:
      console.log("command not found");
      process.exit();
}


function setupEnv() {

  if (fs.existsSync('./.env')) {
    console.error(".env is existing");
    process.exit();
  }

  fs.copyFile("./.env.example", "./.env", err => {
    if (err) {
      console.error(err);
      process.exit();
    } else {
      setupJwtKey();
    }
  })
}


function setupJwtKey() {
  const data = fs.readFileSync("./.env", "utf8")
  const listOfEnvVariable = data.split(/\n/g);
  const indexOfAuthJwt = listOfEnvVariable.findIndex(e => /^BETTER_AUTH_SECRET=/.test(e));

  if (indexOfAuthJwt < 0) {
    listOfEnvVariable.push("BETTER_AUTH_SECRET=" + randomBytes(32).toString("hex"));
  } else {
    listOfEnvVariable[indexOfAuthJwt] = "BETTER_AUTH_SECRET=" + randomBytes(32).toString("hex");
  }

  fs.writeFile("./.env", listOfEnvVariable.join("\n"), error => {
    if (error) {
      console.error(error);
    } else {
      console.log("Setup jwt-key successfully")
    }
  })
}

