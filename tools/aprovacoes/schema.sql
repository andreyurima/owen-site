CREATE TABLE IF NOT EXISTS answers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  client TEXT NOT NULL, post TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('sim','ajuste')),
  note TEXT NOT NULL DEFAULT '', version TEXT NOT NULL,
  author TEXT NOT NULL, at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS answers_client_post ON answers (client, post, id);
