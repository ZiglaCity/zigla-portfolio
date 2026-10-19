"""Generate the exact numerical chart (requires matplotlib and Pillow)."""
from pathlib import Path
import sys
sys.path.insert(0, str(Path('.codex-tmp/plotting').resolve()))
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.ticker import LogLocator, LogFormatterMathtext
from PIL import Image

bg, fg, muted = '#061b32', '#f5f8ff', '#b8cddd'
plt.rcParams.update({'font.family':'DejaVu Sans','font.size':15,'text.color':fg,'axes.labelcolor':fg,'xtick.color':fg,'ytick.color':muted})
fig, ax = plt.subplots(figsize=(12,8), dpi=128, facecolor=bg)
ax.set_facecolor(bg)
features=[10,20,30]
values=[2**n for n in features]
ax.bar(range(3), [v-1 for v in values], bottom=1, width=.53, color=['#28d4e8','#66b8fa','#ffc76a'], zorder=3)
ax.set_yscale('log')
ax.set_ylim(1, 10**11)
ax.set_xticks(range(3), [f'{n} binary features' for n in features])
ax.yaxis.set_major_locator(LogLocator(base=10, subs=(1,),numticks=12))
ax.yaxis.set_major_formatter(LogFormatterMathtext())
ax.set_ylabel('Possible combinations · logarithmic scale', labelpad=15)
ax.grid(axis='y', alpha=.18,zorder=0)
for spine in ax.spines.values(): spine.set_color('#35526a')
for i,(n,value) in enumerate(zip(features,values)):
    ax.text(i,value*2.4,f'$2^{{{n}}}$ = {value:,}',ha='center',va='bottom',fontsize=15,fontweight='bold')
fig.text(.09,.93,'How combinations multiply', fontsize=27, weight='bold')
fig.text(.09,.875,'Independent binary choices: N = 2ⁿ',fontsize=17,color=muted)
fig.text(.09,.065,'Illustrative model—not a biological estimate of human diversity.',fontsize=14,color='#ffc76a')
fig.subplots_adjust(left=.15,right=.96,bottom=.17,top=.79)
out=Path('public/assets/blogs/time-and-identity')
fig.savefig(out/'figure-7.png',dpi=128)
fig.savefig(out/'figure-7.svg')
Image.open(out/'figure-7.png').convert('RGB').save(out/'figure-7.webp',quality=92,method=6)
print('Plotted exact values:',values)
