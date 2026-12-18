import express from "express";
import cors from "cors";
import { DatabaseSync } from "node:sqlite";
import { error } from "node:console";

const db = new DatabaseSync("cinema.db");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("hi ");
});

app.get("/tickets", (req, res) => {
  const alltickets = db.prepare("SELECT * FROM tickets").all();
  res.json(alltickets);
});

app.get("/movies", (req, res) => {
  const allmovies = db.prepare("SELECT * FROM movies").all();
  res.json(allmovies);
});

const buyTicked = (customer, id) => {
  db.exec("BEGIN");
  try {
    const reduceSeatCountByOne = db.prepare(
      `UPDATE movies SET seats = seats - 1 WHERE id = ?`,
    );
    reduceSeatCountByOne.run(id);

    const createTicket = db.prepare(
      `INSERT INTO tickets (customer, movie_id) VALUES(?, ?)`,
    );
    const result = createTicket.run(customer, id);

    db.exec("COMMIT");
    return Number(result.lastInsertRowid);
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
};
app.get("/movies/:id", (req, res) => {
  const id = Number(req.params.id);
  const movie = db.prepare("SELECT * FROM movies WHERE id = ?").get(id);
  if (!movie) {
    res.status(404).json({ errorMessage: "kino oldsongui" });
  } else {
    return res.status(200).json(movie);
  }
});

app.get("/all", (req, res) => {
  const ticked = db
    .prepare(
      `SELECT tickets.id, tickets.customer, movies.title
        FROM tickets
        JOIN movies ON tickets.movie_id = movies.id`,
    )
    .all();
  return res.json(ticked);
});

const findmovie = (id) => {
  return db.prepare("SELECT * FROM movies WHERE id = ?").get(id);
};

app.post("/movies/:id/tickets", (req, res) => {
  const id = Number(req.params.id);
  const { customer } = req.body || {};

  if (!customer) {
    return res.status(400).json({ Message: `нэр байхгүй` });
  }

  const foundMovie = findmovie(id);

  if (!foundMovie) {
    return res.status(404).json({ Message: `kino байхгүй` });
  }

  if (foundMovie.seats === 0) {
    return res.status(400).json({ Message: `суудал дууссан` });
  }

  const lastid = buyTicked(customer, id);
  return res.status(200).json(lastid);
});

app.listen(9000, () => {
  console.log("http://localhost:9000");
});
