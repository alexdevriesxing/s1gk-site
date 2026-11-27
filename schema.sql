CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  name TEXT,
  role TEXT DEFAULT 'player',
  locale TEXT DEFAULT 'en',
  marketplace TEXT DEFAULT 'US',
  consent_marketing INTEGER NOT NULL DEFAULT 1,
  consent_timestamp TEXT NOT NULL,
  unsubscribe_token TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active',
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS waitlist_registrations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL,
  name TEXT,
  product_id TEXT NOT NULL,
  size_preference TEXT,
  locale TEXT DEFAULT 'en',
  consent_marketing INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  UNIQUE(email, product_id)
);

CREATE TABLE IF NOT EXISTS partnership_enquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  enquiry_type TEXT NOT NULL,
  name TEXT NOT NULL,
  organization TEXT,
  email TEXT NOT NULL,
  country TEXT,
  subject TEXT,
  message TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS analytics_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  event_name TEXT NOT NULL,
  category TEXT,
  product_id TEXT,
  brand TEXT,
  asin TEXT,
  marketplace TEXT DEFAULT 'US',
  locale TEXT DEFAULT 'en',
  metadata TEXT,
  created_at TEXT NOT NULL
);
