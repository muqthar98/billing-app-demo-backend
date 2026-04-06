const { readData, writeData } = require("../lib/fileDb");
const { applyQuery } = require("../lib/queryEngine");
const { success, error } = require("../lib/response");

exports.getAll = async (req, res) => {
  const { collection } = req.params;
  const data = await readData(collection);
  const result = applyQuery(data, req.query);
  res.json(success(result));
};

exports.create = async (req, res) => {
  const { collection } = req.params;
  const data = await readData(collection);

  const newItem = {
    id: Date.now().toString(),
    ...req.body,
  };

  data.push(newItem);
  await writeData(collection, data);

  res.json(success({ data: newItem }));
};

exports.updateMany = async (req, res) => {
  try {
    const { collection } = req.params;
    const body = req.body;
    const existingData = await readData(collection);

    let updatedData = existingData.map((item) =>
      item.id === body.id ? { ...item, ...body } : item
    );

    await writeData(collection, updatedData);

    res.json({ success: true, data: updatedData });
  } catch {
    res.status(500).json(error("Failed to update data"));
  }
};

exports.getOne = async (req, res) => {
  const { collection, id } = req.params;
  const data = await readData(collection);
  const item = data.find((d) => d.id === id);

  if (!item) return res.status(404).json(error("Not found"));

  res.json(success({ data: item }));
};

exports.updateOne = async (req, res) => {
  const { collection, id } = req.params;
  let data = await readData(collection);

  let updated = false;
  data = data.map((item) => {
    if (item.id === id) {
      updated = true;
      return { ...item, ...req.body };
    }
    return item;
  });

  if (!updated) return res.status(404).json(error("Not found"));

  await writeData(collection, data);
  res.json(success({ message: "Updated successfully" }));
};

exports.deleteOne = async (req, res) => {
  const { collection, id } = req.params;
  let data = await readData(collection);

  const filtered = data.filter((item) => item.id !== id);
  await writeData(collection, filtered);

  res.json(success({ message: "Deleted successfully" }));
};