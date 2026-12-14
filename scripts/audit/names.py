import re,unicodedata

def key(value):
    return ''.join(c for c in unicodedata.normalize('NFKD',value).lower() if c.isalnum())

def canonical(title,artist):
    who=key(re.sub(r'^the\s+|,?\s+the$','',artist,flags=re.I))
    title=re.sub(r'\s*(?:[\[(](?:\d+|v\d+|version \d+|karaoke|midi|live|[^)]*remaster[^)]*)[\])]| - (?:live|remaster.*|radio edit))$','',title,flags=re.I)
    return who,key(title)

def names(i,path):
    parts=path.replace('_',' ').split('/')
    title=re.sub(r'(?:\.\d+)?\.(midi?|kar)$','',parts.pop(),flags=re.I).strip()
    artist=re.sub(r'^(.+), The$',r'The \1',parts[-1],flags=re.I).strip() if parts else ''
    if i==2 or artist in ['20k folder I got sent','!To Be Sorted','IRL Music','MIDI','Music']:
        artist=''
    return title,artist
