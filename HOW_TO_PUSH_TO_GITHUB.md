# How to Push Your Project to GitHub

This guide will walk you through the steps to get your project code from your local machine into a new repository on GitHub.

Follow these steps in your terminal from the root directory of this project.

### Step 1: Initialize a Git Repository

If you haven't already, you need to initialize Git in your project folder. This command creates a hidden `.git` directory that tracks all your changes.

```bash
git init -b main
```
*(Using `-b main` sets the default branch name to `main`, which is the standard now instead of `master`)*

### Step 2: Add Your Files to Git's Staging Area

This command prepares all the files in your project to be saved in a "commit." The `.` means "all files and folders in the current directory."

```bash
git add .
```

### Step 3: Commit Your Files

A commit is like a snapshot of your code at a specific point in time. You must provide a message with each commit to describe the changes you made.

```bash
git commit -m "Initial commit: Set up CareerWise Navigator project"
```

### Step 4: Create a New Repository on GitHub

1.  Go to [GitHub.com](https://github.com) and log in.
2.  Click the **+** icon in the top-right corner and select **"New repository"**.
3.  Give your repository a name (e.g., `careerwise-navigator`).
4.  You can add a description, but leave the "Initialize this repository with..." options **unchecked** because you already have a project locally.
5.  Click **"Create repository"**.

### Step 5: Link Your Local Repository to GitHub

After creating the repository, GitHub will show you a URL. Copy it. It will look something like this: `https://github.com/your-username/your-repo-name.git`.

Now, run the following command in your terminal, replacing the URL with the one you just copied. This command tells your local Git repository where the remote "origin" (your GitHub repo) is located.

```bash
git remote add origin https://github.com/your-username/your-repo-name.git
```

### Step 5.5: How to Check or Change Your Remote URL (Optional)

If you made a mistake or want to change the GitHub repository you're pushing to, you can easily update it.

**To check your current remote URL:**
Run this command to see where "origin" is currently pointing.
```bash
git remote -v
```

**To change the URL:**
If you need to change it, use the `set-url` command. Replace the URL below with your new repository URL.
```bash
git remote set-url origin https://github.com/your-new-username/your-new-repo-name.git
```

### Step 6: Push Your Code to GitHub

This is the final step. The `push` command sends your committed files to the remote repository on GitHub. The `-u` flag links your local `main` branch with the `origin/main` branch, so in the future, you can just run `git push`.

```bash
git push -u origin main
```

That's it! If you refresh your GitHub page, you will see all your project files there.
