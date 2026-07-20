## Git Cheat Sheet (Beginner)



##### 1\. Open your project folder



pwd                     # Show current directory

ls                      # List files and folders

cd folder-name          # Change directory



\---



##### 2\. Initialize Git (Only once)



git init



\---



##### 3\. Connect to GitHub (Only once)



git remote add origin https://github.com/username/repository.git



Verify:



git remote -v



\---



##### 4\. Check project status



git status



\---



##### 5\. Stage changes



git add .



(Stage all files)



\---



##### 6\. Save a snapshot



git commit -m "Describe your changes"



Example:



git commit -m "Add array splice practice"



\---



##### 7\. Upload to GitHub



First push:



git push -u origin main



(or master if your repository uses master)



After the first push:



git push



\---



##### 8\. Download latest changes



git pull



\---



##### 9\. View commit history



git log



\---



##### 10\. Branch commands



Show current branch:



git branch



Rename branch:



git branch -M main



\---



##### 11\. Verify current GitHub repository



git remote -v



\---



###### Typical Daily Workflow



git status

git add .

git commit -m "Describe what you changed"

git push

