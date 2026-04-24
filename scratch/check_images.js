
const urls = [
  '620-spider-man', '346-iron-man', '149-captain-america', '659-thor', '332-hulk',
  '107-black-widow', '226-doctor-strange', '106-black-panther', '156-captain-marvel', '697-vision',
  '313-hawkeye', '579-scarlet-witch', '530-quicksilver', '201-daredevil', '31-ant-man',
  '708-wasp', '714-winter-soldier', '628-star-lord', '275-gamora',
  '644-superman', '70-batman', '720-wonder-woman', '265-flash', '298-green-lantern',
  '38-aquaman', '194-cyborg', '315-hawkman', '101-black-canary', '297-green-arrow',
  '48-atom', '724-zatanna', '703-vixen', '261-firestorm', '442-mera',
  '627-starfire', '542-raven', '561-robin', '78-beast-boy'
];

async function check() {
  for (const slug of urls) {
    const url = `https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/${slug}.jpg`;
    try {
      const resp = await fetch(url, { method: 'HEAD' });
      if (!resp.ok) console.log(`FAILED: ${slug}`);
    } catch (e) {
      console.log(`ERROR: ${slug}`);
    }
  }
}

check();
