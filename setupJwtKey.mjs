import { randomBytes } from "node:crypto";
import fs from "node:fs";

export default function setupJwtKey() {
  fs.readFile("./.env", "utf8", (err, data) => {
    if (err) {
      console.error(err);
      process.exit();
    }
    const listOfEnvVariable = data.split(/\n/g);
    const indexOfAuthJwt = listOfEnvVariable.findIndex(e => /^AUTH_JWT=/.test(e));

    if (indexOfAuthJwt < 0) {
      listOfEnvVariable.push("AUTH_JWT=" + randomBytes(32).toString("hex"));
    } else {
      listOfEnvVariable[indexOfAuthJwt] = "AUTH_JWT=" + randomBytes(32).toString("hex");
    }

    fs.writeFile("./.env", listOfEnvVariable.join("\n"), error => {
      if (error) {
        console.error(error);
      } else {
        console.log("Setup jwt-key successfully")
      }
    })
  });
}

setupJwtKey();
