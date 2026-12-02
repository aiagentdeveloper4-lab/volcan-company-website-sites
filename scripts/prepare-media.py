from pathlib import Path
import shutil,subprocess,hashlib,json
import cv2
from PIL import Image
root=Path(__file__).resolve().parents[2]
project=root/'volcan-digital-solutions';public=project/'public/assets'
for folder in ['brand','office','projects']: (public/folder).mkdir(parents=True,exist_ok=True)
logo=Path('D:/al arab/Volcan Digital Solutions Logo.png')
shutil.copy2(logo,public/'brand/volcan-logo.png')
sources={
 'elite-bite':root/'demo_video/elite_bite/english/slides/05_dashboard.png',
 'elite-bite-billing':root/'demo_video/elite_bite/english/slides/04_billing.png',
 'pharmacy':root/'clinic-pos-desktop/artifacts/verification/dashboard.png',
 'pharmacy-billing':root/'clinic-pos-desktop/artifacts/verification/billing.png',
 'growth-network':root/'ar-growth-network/backups/shared-theme-public-desktop.png',
 'smart-khata':root/'portfolio-site/assets/construction-dashboard.png',
 'birthday':root/'birthday-surprise-20261101/.runtime/live-ahsan-mobile.png',
}
report={ 'logo':{'source':str(logo),'sha256':hashlib.sha256(logo.read_bytes()).hexdigest()}, 'project_images':{},'office':[]}
for name,source in sources.items():
 if not source.exists(): continue
 image=Image.open(source).convert('RGB');image.thumbnail((1600,1400));image.save(public/f'projects/{name}.webp',quality=87,method=6)
 report['project_images'][name]=str(source)
video=Path('D:/al arab/Volcan_Digital_Solutions_Final.mp4')
capture=cv2.VideoCapture(str(video))
for n,(a,b) in enumerate([(3.2,4.2),(5.3,6.5),(8.4,9.8),(15.2,17.1),(17.8,19.3),(28.5,30.2)],1):
 best=None;score=-1;best_time=a
 for i in range(8):
  t=a+(b-a)*i/7;capture.set(cv2.CAP_PROP_POS_MSEC,t*1000);ok,frame=capture.read()
  if not ok:continue
  sharp=cv2.Laplacian(cv2.cvtColor(frame,cv2.COLOR_BGR2GRAY),cv2.CV_64F).var()
  if sharp>score:best=frame;score=sharp;best_time=t
 if best is not None:
  im=Image.fromarray(cv2.cvtColor(best,cv2.COLOR_BGR2RGB));im.thumbnail((900,1200));im.save(public/f'office/office-{n:02}.webp',quality=86,method=6)
  report['office'].append({'file':f'office-{n:02}.webp','source':str(video),'seconds':round(best_time,3),'sharpness':round(score,1)})
capture.release()
ff=root/'.runtime/python312/Lib/site-packages/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v7.1.exe'
# Preserve the actual office imagery; omit old address/contact title cards and audio.
subprocess.run([str(ff),'-v','error','-i',str(video),'-filter_complex','[0:v]trim=start=3:end=10.5,setpts=PTS-STARTPTS[a];[0:v]trim=start=15:end=30,setpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=1:a=0,scale=576:-2[v]','-map','[v]','-an','-c:v','libx264','-preset','fast','-crf','25','-pix_fmt','yuv420p','-movflags','+faststart','-y',str(public/'office/office-video.mp4')],check=True)
assert hashlib.sha256((public/'brand/volcan-logo.png').read_bytes()).hexdigest()==report['logo']['sha256']
(project/'ASSET-PROVENANCE.json').write_text(json.dumps(report,indent=2),encoding='utf8')
print(json.dumps({'original_logo_preserved':True,'project_images':len(report['project_images']),'authentic_office_photos':len(report['office']),'office_video_bytes':(public/'office/office-video.mp4').stat().st_size}))
