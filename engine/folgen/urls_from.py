import json,sys
f,d=sys.argv[1],sys.argv[2]
r=json.load(open(f)); plan=json.load(open(d+'/vo_plan.json'))
print('completed',r['all_completed'],'fail',r['has_failures'],len(r['media']))
m={x['prompt'].strip():x['url'] for x in r['media']}
out=[]
for _,s in plan:
    out.append(m.get(s.strip(),'MISSING'))
open(d+'/urls.txt','w').write('\n'.join(out)+'\n'); print(sum(u=='MISSING' for u in out),'missing')
