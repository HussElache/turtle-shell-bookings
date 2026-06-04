CREATE TABLE enquiries (
  id              UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  reference       TEXT NOT NULL UNIQUE,
  created_at      TIMESTAMPTZ DEFAULT NOW(),

  first_name      TEXT NOT NULL,
  last_name       TEXT NOT NULL,
  phone           TEXT NOT NULL,
  email           TEXT NOT NULL,

  occasion        TEXT NOT NULL,
  event_date      DATE NOT NULL,
  start_time      TEXT NOT NULL,
  guests          TEXT,
  day_of_week     TEXT,
  duration_hours  INT,

  hire_cost       INT,
  pkg_cost        INT,
  dessert_cost    INT,
  total_cost      INT,
  deposit_due     INT,

  package_id      TEXT,
  package_name    TEXT,
  dessert         TEXT,
  music_option    TEXT,
  dj_name         TEXT,

  external_food   TEXT,
  notes           TEXT,
  hear_about      TEXT,

  status          TEXT DEFAULT 'pending',
  terms_accepted  BOOLEAN DEFAULT TRUE
);

CREATE INDEX idx_enquiries_email ON enquiries(email);
CREATE INDEX idx_enquiries_event_date ON enquiries(event_date);
CREATE INDEX idx_enquiries_status ON enquiries(status);
