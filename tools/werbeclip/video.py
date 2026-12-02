#!/usr/bin/env python3
"""Setzt die Folien aus tools/werbeclip/frames/ zum Werbeclip zusammen (ffmpeg).

Ergebnis: site/video/vamireo-werbeclip.mp4 (1920 × 1080, H.264, ohne Ton)
und das Vorschaubild site/video/vamireo-werbeclip.webp.
Aufruf aus dem Repository-Wurzelverzeichnis:  python3 tools/werbeclip/video.py
"""
import os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
ZIEL = '../../site/video/vamireo-werbeclip.mp4'
import subprocess, glob
fps=30; T=0.6
# Dauer je Folie in Sekunden (Reihenfolge wie in folien.js)
dauer=[4.5,5,5.5,5,5,5.5,5,5,5.5,4.5,5,5,5,6]
fs=sorted(glob.glob('frames/s*.png')); assert len(fs)==len(dauer)
cmd=['ffmpeg','-y','-loglevel','error']
for f in fs: cmd+=['-i',f]
fl=[]
for i,d in enumerate(dauer):
    n=int(d*fps)
    fl.append(f"[{i}:v]scale=3840:2160,zoompan=z='1+0.045*on/{n}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={n}:s=1920x1080:fps={fps},format=yuv420p,setsar=1[v{i}]")
prev='v0'; off=0
for i in range(1,len(dauer)):
    off+=dauer[i-1]-T
    fl.append(f"[{prev}][v{i}]xfade=transition=fade:duration={T}:offset={off:.3f}[x{i}]"); prev=f'x{i}'
fl.append(f"[{prev}]fade=t=out:st={sum(dauer)-T*(len(dauer)-1)-0.8:.3f}:d=0.8[out]")
total=sum(dauer)-T*(len(dauer)-1)
cmd+=['-filter_complex',';'.join(fl),'-map','[out]','-t',f'{total:.3f}',
      '-c:v','libx264','-preset','slow','-crf','23','-pix_fmt','yuv420p','-an','-movflags','+faststart',ZIEL]
subprocess.run(cmd,check=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','frames/s00.png','-vf','scale=1280:-1','-quality','82',ZIEL.replace('.mp4','.webp')],check=True)
print('Länge', round(total,1), 's ->', ZIEL)
