import json
import sqlite3
from pathlib import Path

json_file = Path("/Users/collin/Downloads/exercises.json")
db = Path("../app.db")
#load json file
with open(json_file, 'r', encoding='utf-8') as f:
    records = json.load(f)
# create list wiht entries to json values
entries = []
for entry in records:
    temp = (
        entry.get('name'),
        entry.get('force'),
        entry.get('level'),
        entry.get('mechanic'),
        entry.get('equipment'),
        json.dumps(entry.get('primaryMuscles')),
        json.dumps(entry.get('secondaryMuscles')),
        json.dumps(entry.get('instructions')),
        entry.get('category'),
        json.dumps(entry.get('images'))
    )
    entries.append(temp)
# open db connection insert data and close
arg = "INSERT INTO exercises (name, force, level, mechanic, equipment, primary_muscles, secondary_muscles, instructions, category, images) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
with sqlite3.connect(db) as conn:
    conn.executemany(arg, entries)
