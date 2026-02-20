@echo off
git config user.email "student@rrce.edu"
git config user.name "Student"
git add .
git commit -m "Fix deployment: Upload full project structure"
git push -u origin main --force
