#!/bin/bash
# 🚀 Convert full TypeScript React/Next.js project to plain JavaScript + JSX
# Usage: bash convert-tsx-to-jsx.sh

echo "🔍 Starting conversion from TypeScript (.ts/.tsx) to JavaScript (.js/.jsx)..."

# 1️⃣ Rename .tsx to .jsx
find . -type f -name "*.tsx" | while read -r file; do
  newfile="${file%.tsx}.jsx"
  mv "$file" "$newfile"
  echo "📄 Renamed: $file → $newfile"
done

# 2️⃣ Rename .ts to .js (except tsconfig)
find . -type f -name "*.ts" ! -name "tsconfig.json" | while read -r file; do
  newfile="${file%.ts}.js"
  mv "$file" "$newfile"
  echo "📄 Renamed: $file → $newfile"
done

# 3️⃣ Remove TypeScript config files
rm -f tsconfig.json next-env.d.ts
echo "🧹 Removed TypeScript configuration files"

# 4️⃣ Uninstall TypeScript-related packages
if [ -f package.json ]; then
  echo "📦 Removing TypeScript dependencies..."
  npm uninstall typescript @types/react @types/react-dom @types/node 2>/dev/null
fi

# 5️⃣ Clean up TypeScript syntax
echo "🧠 Removing TypeScript syntax (type/interface/import type)..."
find . -type f -name "*.jsx" -o -name "*.js" | while read -r file; do
  sed -i.bak '/^import type/d' "$file"
  sed -i.bak '/interface /d' "$file"
  sed -i.bak 's/:\s*[A-Za-z0-9_<>{}, ]*//g' "$file"
  sed -i.bak 's/Readonly<//g' "$file"
  sed -i.bak 's/>$//g' "$file"
  rm -f "$file.bak"
done

# 6️⃣ Fix imports (remove .ts/.tsx extensions in imports)
find . -type f -name "*.jsx" -o -name "*.js" | while read -r file; do
  sed -i.bak 's/\.tsx//g' "$file"
  sed -i.bak 's/\.ts//g' "$file"
  rm -f "$file.bak"
done

echo "✅ Conversion complete! You can now run:"
echo "   npm run dev"
