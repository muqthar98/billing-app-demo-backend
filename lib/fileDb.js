const fs = require("fs").promises;
const path = require("path");

const getFilePath = (collection) =>
  path.join(__dirname, `../data/${collection}.json`);

exports.readData = async (collection) => {
  try {
    const filePath = getFilePath(collection);
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data || "[]");
  } catch {
    return [];
  }
};

exports.writeData = async (collection, data) => {
  const filePath = getFilePath(collection);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
};