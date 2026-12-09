#!/usr/bin/env python3
"""Draws the iOS app icon and launch image from the YAZ Games logo outlines (no font): "YA" on top, "Z" and the sun block below.
Colours: Gece #15131C ground, Kağıt #F4F2EE letters, Limon #FFC93C and Güneş #FF5B22 block. Usage: python3 tools/icons.py"""
import pathlib
from PIL import Image,ImageDraw
root=pathlib.Path(__file__).resolve().parent.parent/'ios/App/App/Assets.xcassets'
GECE,KAGIT,LIMON,GUNES='#15131C','#F4F2EE','#FFC93C','#FF5B22'
# outlines from the logo in parts/a.js (LOGO), in its 150-unit letter height
Y=[(70.2,150),(70.2,89.8),(0,0),(51.2,0),(93.4,54),(135.4,0),(186.6,0),(116.8,89),(116.8,150)]
A=[(309.8,0),(377,150),(327.2,150),(315.8,123),(242.2,123),(230.8,150),(181.2,150),(248.2,0)]
HOLE=[(300.2,85.8),(279,35.19),(257.8,85.8)]
Z=[(379.2,150),(379.2,116.6),(463.8,36),(380,36),(380,0),(525.4,0),(525.4,33.19),(441,114),(526,114),(526,150)]
BLOCK=[(0,48.75,LIMON),(48.75,90,GUNES),(97.5,116.25,GUNES),(123.75,136.87,GUNES),(144.38,150,GUNES)] # cursor: lemon top, sun body, three cuts
W,H,GAP=377,336,36 # "YA" is 377 wide; the second row starts 150+36 down

def mark(size,width):
    """A size x size Gece square with the mark `width` px wide in the middle, drawn 4x and scaled down for smooth edges."""
    k=4;im=Image.new('RGB',(size*k,size*k),GECE);d=ImageDraw.Draw(im)
    s=width*k/W;x0=(size*k-W*s)/2;y0=(size*k-H*s)/2
    poly=lambda pts,dx,dy,c:d.polygon([(x0+(x+dx)*s,y0+(y+dy)*s) for x,y in pts],fill=c)
    poly(Y,0,0,KAGIT);poly(A,0,0,KAGIT);poly(HOLE,0,0,GECE)
    dy=150+GAP;poly(Z,-379.2,dy,KAGIT)
    bx=146.8+24.2 # the logo's gap between Z and the block
    for t,b,c in BLOCK:d.rectangle([x0+bx*s,y0+(dy+t)*s,x0+(bx+112.5)*s-1,y0+(dy+b)*s-1],fill=c)
    return im.resize((size,size),Image.LANCZOS)

mark(1024,600).save(root/'AppIcon.appiconset/AppIcon-512@2x.png') # no alpha: the App Store refuses icons with one
sp=mark(2732,620) # the launch image is cropped to the screen (aspect fill), so the mark stays small and central
for n in ['splash-2732x2732.png','splash-2732x2732-1.png','splash-2732x2732-2.png']:sp.save(root/'Splash.imageset'/n)
