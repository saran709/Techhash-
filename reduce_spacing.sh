#!/bin/bash
FILES="src/pages/*.tsx"

for f in $FILES; do
  # Reduce vertical paddings
  sed -i 's/py-24/py-12/g' "$f"
  sed -i 's/sm:py-32/sm:py-16/g' "$f"
  sed -i 's/pb-32/pb-16/g' "$f"
  sed -i 's/pb-40/pb-20/g' "$f"
  sed -i 's/sm:pb-40/sm:pb-20/g' "$f"
  sed -i 's/lg:pb-48/lg:pb-24/g' "$f"
  sed -i 's/pb-24/pb-12/g' "$f"
  sed -i 's/sm:pb-32/sm:pb-16/g' "$f"
  sed -i 's/pt-24/pt-12/g' "$f"
  sed -i 's/sm:pt-32/sm:pt-16/g' "$f"
  
  # Reduce margins
  sed -i 's/mb-24/mb-12/g' "$f"
  sed -i 's/mb-16/mb-8/g' "$f"
  sed -i 's/mt-16/mt-8/g' "$f"
  sed -i 's/mt-24/mt-12/g' "$f"
  sed -i 's/mb-12/mb-8/g' "$f"
  sed -i 's/mt-12/mt-8/g' "$f"
  
  # Reduce gaps
  sed -i 's/gap-16/gap-8/g' "$f"
done
echo "Spacing reduced."
