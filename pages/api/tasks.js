let tasks = [];

export default function handler(req, res) {
  if (req.method === "GET") {
    res.status(200).json(tasks);
  }

  if (req.method === "POST") {
    const body = JSON.parse(req.body);
    tasks.push({
      id: Date.now(),
      text: body.text,
    });
    res.status(201).json(tasks);
  }

  if (req.method === "DELETE") {
    const { id } = req.query;
    tasks = tasks.filter((t) => t.id != id);
    res.status(200).json(tasks);
  }
}
