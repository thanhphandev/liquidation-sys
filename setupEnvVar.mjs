import fs from "node:fs";
import setupJwtKey from "./setupJwtKey.mjs";

if (fs.existsSync('./.env')) {
  console.error(".env is existing");
  process.exit();
}

fs.copyFile("./.env.example", "./.env", err => {
  if (err) {
    console.error(err);
    process.exit();
  }
})

setupJwtKey();
