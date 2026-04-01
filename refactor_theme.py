import os
import re

dir_path = r"c:\portofolio-april-2026\components"
files = [os.path.join(dp, f) for dp, dn, filenames in os.walk(dir_path) for f in filenames if f.endswith('.tsx')]

# Add app/page.tsx just in case
files.append(r"c:\portofolio-april-2026\app\page.tsx")

replacements = {
    r'\btext-white\b': 'text-slate-900 dark:text-white',
    r'\btext-slate-300\b': 'text-slate-600 dark:text-slate-300',
    r'\btext-slate-400\b': 'text-slate-500 dark:text-slate-400',
    r'\btext-slate-500\b': 'text-slate-400 dark:text-slate-500',
    r'\bbg-slate-800\b': 'bg-white dark:bg-slate-800',
    r'\bbg-slate-900\b': 'bg-slate-50 dark:bg-slate-900',
    r'\bbg-\[\#05050A\]\b': 'bg-zinc-50 dark:bg-[#05050A]',
    r'\bbg-\[\#11131F\]\b': 'bg-white dark:bg-[#11131F]',
    r'\bbg-\[\#1A1D2D\]\b': 'bg-slate-100 dark:bg-[#1A1D2D]',
    r'\bborder-slate-800\b': 'border-slate-200 dark:border-slate-800',
    r'\bborder-slate-700\b': 'border-slate-300 dark:border-slate-700',
    r'\bborder-white\/5\b': 'border-black/5 dark:border-white/5',
    r'\bbg-white\/5\b': 'bg-black/5 dark:bg-white/5',
    r'\bborder-white\/10\b': 'border-black/10 dark:border-white/10',
    r'\bborder-white\/20\b': 'border-black/20 dark:border-white/20',
}

for file in files:
    if not os.path.exists(file): continue
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    new_content = content
    for pattern, repl in replacements.items():
        # (?<!dark:) to prevent matching classes that already have dark: prefix
        new_content = re.sub(r'(?<!dark:)' + pattern, repl, new_content)
        
    if new_content != content:
        with open(file, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {file}")
