"""Submit the same graph shipped to Studio and verify the downloaded video."""
import json, pathlib, subprocess, sys, time, urllib.parse, urllib.request

base = 'http://127.0.0.1:8188/'
def get(path, data=None):
    req = urllib.request.Request(base+path, data, {'Content-Type':'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=60) as response:
            return response.read()
    except urllib.error.HTTPError as err:
        raise RuntimeError(err.read().decode()[:2000]) from err

graph = json.loads(pathlib.Path(__file__).with_name('comfyui-workflow.json').read_text())
job = json.loads(get('prompt', json.dumps({'prompt':graph}).encode()))['prompt_id']
print(job, flush=True)
for _ in range(600):
    data = json.loads(get('history/'+job)).get(job)
    if data:
        if data['status']['status_str']=='error':
            raise RuntimeError(str(data['status'])[:1300])
        item = next(v for items in data['outputs']['11'].values() if isinstance(items,list)
                    for v in items if isinstance(v,dict) and v.get('filename','').endswith('.mp4'))
        out = pathlib.Path(sys.argv[1])
        out.write_bytes(get('view?'+urllib.parse.urlencode(item)))
        subprocess.run(['ffmpeg','-v','error','-xerror','-i',out,'-map','0:v','-f','null','-'],check=True)
        subprocess.run(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,nb_frames,duration',out],check=True)
        break
    time.sleep(2)
else:
    raise TimeoutError(job)
