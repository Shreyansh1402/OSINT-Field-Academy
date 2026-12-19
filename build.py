import glob,re,subprocess,sys
parts=sorted(glob.glob('src/*'))
out=''.join(open(p).read() for p in parts)
open('index.html','w').write(out)
js=re.findall(r'<script>([\s\S]*?)</script>',out)[-1];open('/tmp/a.js','w').write(js)
r=subprocess.run(['node','--check','/tmp/a.js'],capture_output=True,text=True)
print(len(out),'bytes', 'JS OK' if r.returncode==0 else r.stderr[:1500])
