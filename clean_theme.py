import os

dir_path = r"c:\portofolio-april-2026\components"
files = [os.path.join(dp, f) for dp, dn, filenames in os.walk(dir_path) for f in filenames if f.endswith('.tsx')]
files.append(r"c:\portofolio-april-2026\app\page.tsx")

for file in files:
    if not os.path.exists(file): continue
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()

    new_content = content.replace("dark:text-slate-500 dark:text-slate-400", "dark:text-slate-400")
    new_content = new_content.replace("text-slate-400 dark:text-slate-500 dark:text-slate-400", "text-slate-500 dark:text-slate-400")
    new_content = new_content.replace("text-zinc-50 dark:bg-[#05050A]", "bg-zinc-50 dark:bg-[#05050A]") # just in case

    if new_content != content:
        with open(file, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Cleaned {file}")
