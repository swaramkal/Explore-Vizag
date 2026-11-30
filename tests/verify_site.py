from pathlib import Path
import re, json
ROOT=Path(__file__).resolve().parents[1]
required=['index.html','destinations/index.html','destinations/detail.html','trip-planner/index.html','guides/index.html','updates/index.html','transportation/index.html','admin/index.html','assets/js/site.js','assets/js/data.js','assets/js/firebase-config.js','firebase/firestore.rules','firebase/storage.rules','docs/FIREBASE_SETUP.md']
missing=[x for x in required if not (ROOT/x).is_file()]
assert not missing, f'Missing required files: {missing}'
data=(ROOT/'assets/js/data.js').read_text()
ids=re.findall(r'^    id: "([^"]+)"',data,re.M)
# IDs include geo groups, destinations, blogs and experiences; count destination block separately.
block=data.split('export const DESTINATIONS = [',1)[1].split('export const INITIAL_BLOGS',1)[0]
dests=re.findall(r'^    id: "([^"]+)"',block,re.M)
assert len(dests)>=15, f'Expected destination content, found {len(dests)}'
config=(ROOT/'assets/js/firebase-config.js').read_text()
for v in ['explore-vizag.firebaseapp.com','projectId: "explore-vizag"','G-ETB613VKXP'] : assert v in config, v
site=(ROOT/'assets/js/site.js').read_text()
for v in ['super_admin','not_verified','lastVerifiedDate','trip-planner','transportEnquiries']: assert v in site, v
print(f'Project files OK; {len(dests)} destination records retained; Firebase project config OK.')
