import re,json,sys
base='/tmp/claude-0/-home-user-Dan/30a9daea-c970-5c6a-b261-03a8524284d0/scratchpad/'
src=open(base+'plan/spring.html').read()
css=re.search(r'<style>(.*?)</style>',src,re.S).group(1)
body=src[src.index('<section class="band hero">'):src.index('</footer>')+len('</footer>')]
IDS=['glide','tip','cw','ptab','ladder','pbar','pnum','clr','rdOut','rd','goals']
SEC=['timeline','week','running','gym','food','recovery','looks','tracking','life']
for i in IDS: body=re.sub(r'id="%s"'%i,'id="pl-%s"'%i,body)
for i in SEC: body=body.replace('id="%s"'%i,'id="pl-%s"'%i)
# section jump row
jump='<nav class="pljump" aria-label="Plan sections">'+''.join('<button type="button" data-plgo="%s">%s</button>'%(k,n) for k,n in [('timeline','Timeline'),('week','The week'),('running','Running'),('gym','Gym'),('food','Food'),('recovery','Recovery'),('looks','Looks'),('tracking','Tracking'),('life','For life')])+'</nav>'
markup='<div class="pl">'+jump+body+'</div>'
# scope css
def scope_sel(sel):
    out=[]
    for p in sel.split(','):
        p=p.strip()
        if not p: continue
        if p.startswith(':root[data-theme') or p in('html',) or p.startswith('body::before'): continue
        if p in(':root','body'): out.append('.pl'); continue
        for i in IDS: p=re.sub(r'#%s\b'%i,'#pl-'+i,p)
        out.append('.pl '+p)
    return ','.join(out)
def scope(block):
    res='';i=0
    while i<len(block):
        j=block.find('{',i)
        if j<0: break
        sel=block[i:j].strip()
        if sel.startswith('@media'):
            depth=1;k=j+1
            while depth:
                if block[k]=='{':depth+=1
                elif block[k]=='}':depth-=1
                k+=1
            res+=sel+'{'+scope(block[j+1:k-1])+'}\n';i=k;continue
        k=block.index('}',j)
        s=scope_sel(sel)
        if s: res+=s+block[j:k+1]+'\n'
        i=k+1
    return res
scss=scope(css)
scss+=""".pl{background:var(--bg);color:var(--ink);font:16px/1.6 Inter,system-ui,-apple-system,sans-serif;border-radius:22px;overflow:hidden;margin-top:8px}
.pl .band{padding-left:max(3vw,14px);padding-right:max(3vw,14px)}
.pljump{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;padding:10px max(3vw,14px) 0}
.pljump::-webkit-scrollbar{display:none}
.pljump button{flex:none;background:#161b23;color:#b9c0ca;border:1px solid #232b36;border-radius:999px;font:500 14px Inter,sans-serif;padding:0 14px;min-height:40px;cursor:pointer}
.pljump button:focus-visible{outline:2px solid #7cc4d6;outline-offset:2px}
.pl .ladder li.auto .sub::after{content:" · from your logs";color:#62c690}
"""
open(base+'plan/pl.css','w').write(scss)
open(base+'plan/pl.json','w').write(json.dumps(markup))
print(len(scss),len(markup))
