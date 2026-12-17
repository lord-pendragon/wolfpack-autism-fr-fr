from urllib.request import urlopen
import re

url = "https://monsterhunterworld.wiki.fextralife.com/Armor"
page = urlopen(url)

print(page)

html_bytes = page.read()
html = html_bytes.decode("utf-8")
matching = []

title_pattern = re.compile(r'title=["\']([^"\']*)["\']', re.IGNORECASE)

for line in html.splitlines():
  stripped = line.lstrip()
  if stripped.lower().startswith("<a") and "armor" in stripped.lower():
    match = title_pattern.search(stripped)
    if match:
      title_value = match.group(1)
      matching.append(title_value)


with open("armor.txt", "w", encoding="utf-8") as f:
  for line in matching:
    f.write(line + "\n")