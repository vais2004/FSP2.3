const fs = require("fs");
const path = require("path");
const { Parser } = require("json2csv");

//path to json file
const jsonFilePath = path.join(__dirname, "data.json");

//read the JSON file
try {
  const jsonData = fs.readFileSync(jsonFilePath, "utf-8");
  // console.log(jsonData);
  const data = JSON.parse(jsonData);
  // console.log(data)

  //create a new csv parser
  const jsonCsvParser = new Parser();
  const csv = jsonCsvParser.parse(data);

  //write the csv data to file
  const csvFilePath = path.join(__dirname, "convertedData.csv");
  fs.writeFileSync(csvFilePath, csv);
  console.log("Conversion Successfull.");
} catch (error) {
  console.error("Error reading or converting to csv", error);
}
