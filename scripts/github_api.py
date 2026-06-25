"""
GitHub API Integration for NEXUS Project

Usage:
    python github_api.py --token YOUR_TOKEN --action list_repos
    python github_api.py --token YOUR_TOKEN --action create_issue --title "Bug" --body "Description"
"""

import os
import sys
import json
import argparse
from getpass import getpass
from pathlib import Path

try:
    import httpx
except ImportError:
    print("Installing httpx...")
    os.system("pip install httpx")
    import httpx

# Configuration
GITHUB_API_BASE = "https://api.github.com"
OWNER = "navilo77"
REPO = "nexa-"


def get_token():
    """Get GitHub token from env, args, or prompt"""
    token = os.environ.get("GITHUB_TOKEN")
    if not token:
        token = getpass("Enter GitHub Token: ")
    return token


def make_request(method, endpoint, token, data=None):
    """Make authenticated GitHub API request"""
    headers = {
        "Authorization": f"token {token}",
        "Accept": "application/vnd.github.v3+json",
        "User-Agent": "NEXUS-GitHub-CLI"
    }
    
    url = f"{GITHUB_API_BASE}{endpoint}"
    
    with httpx.Client() as client:
        if method == "GET":
            response = client.get(url, headers=headers)
        elif method == "POST":
            response = client.post(url, headers=headers, json=data)
        elif method == "PUT":
            response = client.put(url, headers=headers, json=data)
        elif method == "DELETE":
            response = client.delete(url, headers=headers)
        else:
            raise ValueError(f"Unsupported method: {method}")
    
    response.raise_for_status()
    
    if response.status_code == 204:
        return None
    
    return response.json()


def list_repos(token):
    """List all repositories for owner"""
    repos = make_request("GET", f"/users/{OWNER}/repos", token)
    print(f"\n{'='*60}")
    print(f"Repositories for @{OWNER}")
    print(f"{'='*60}\n")
    
    for repo in repos:
        print(f"📁 {repo['name']}")
        print(f"   URL: {repo['html_url']}")
        print(f"   Description: {repo.get('description') or 'No description'}")
        print(f"   Stars: ⭐ {repo['stargazers_count']}")
        print(f"   Forks: 🍴 {repo['forks_count']}")
        print(f"   Language: {repo.get('language') or 'N/A'}")
        print(f"   Updated: {repo['updated_at'][:10]}")
        print()
    
    return repos


def get_repo_info(token):
    """Get detailed repo information"""
    repo = make_request("GET", f"/repos/{OWNER}/{REPO}", token)
    
    print(f"\n{'='*60}")
    print(f"Repository: {repo['full_name']}")
    print(f"{'='*60}\n")
    print(f"📝 Description: {repo.get('description') or 'No description'}")
    print(f"🔗 URL: {repo['html_url']}")
    print(f"🌟 Stars: {repo['stargazers_count']}")
    print(f"🍴 Forks: {repo['forks_count']}")
    print(f"👁️ Watchers: {repo['watchers_count']}")
    print(f"📦 Size: {repo['size']} KB")
    print(f"💻 Language: {repo.get('language') or 'N/A'}")
    print(f"🔀 Default Branch: {repo['default_branch']}")
    print(f"📅 Created: {repo['created_at'][:10]}")
    print(f"🔄 Updated: {repo['updated_at'][:10]}")
    print(f"🛡️ Private: {'Yes' if repo['private'] else 'No'}")
    print(f"📜 License: {repo['license']['name'] if repo.get('license') else 'None'}")
    print()
    
    return repo


def list_issues(token):
    """List issues for repository"""
    issues = make_request("GET", f"/repos/{OWNER}/{REPO}/issues", token)
    
    print(f"\n{'='*60}")
    print(f"Issues in {OWNER}/{REPO}")
    print(f"{'='*60}\n")
    
    if not issues:
        print("✅ No open issues!")
        return
    
    for issue in issues:
        print(f"#{issue['number']} - {issue['title']}")
        print(f"   State: {issue['state']}")
        print(f"   Labels: {', '.join([l['name'] for l in issue.get('labels', [])]) or 'None'}")
        print(f"   Created: {issue['created_at'][:10]} by @{issue['user']['login']}")
        print(f"   URL: {issue['html_url']}")
        print()
    
    return issues


def create_issue(token, title, body=""):
    """Create a new issue"""
    data = {
        "title": title,
        "body": body
    }
    
    issue = make_request("POST", f"/repos/{OWNER}/{REPO}/issues", token, data)
    
    print(f"\n✅ Issue created successfully!")
    print(f"   #{issue['number']}: {issue['title']}")
    print(f"   URL: {issue['html_url']}")
    print()
    
    return issue


def list_branches(token):
    """List all branches"""
    branches = make_request("GET", f"/repos/{OWNER}/{REPO}/branches", token)
    
    print(f"\n{'='*60}")
    print(f"Branches in {OWNER}/{REPO}")
    print(f"{'='*60}\n")
    
    for branch in branches:
        print(f"🌿 {branch['name']}")
        print(f"   Commit: {branch['commit']['sha'][:7]} - {branch['commit']['commit']['message'][:50]}")
        print(f"   Date: {branch['commit']['commit']['author']['date'][:10]}")
        print()
    
    return branches


def get_workflow_runs(token):
    """Get GitHub Actions workflow runs"""
    runs = make_request("GET", f"/repos/{OWNER}/{REPO}/actions/runs", token)
    
    print(f"\n{'='*60}")
    print(f"Recent Workflow Runs in {OWNER}/{REPO}")
    print(f"{'='*60}\n")
    
    if not runs.get('workflow_runs'):
        print("No workflow runs found.")
        return
    
    for run in runs['workflow_runs'][:10]:  # Show last 10
        emoji = "✅" if run['conclusion'] == 'success' else "❌" if run['conclusion'] == 'failure' else "⏳"
        print(f"{emoji} {run['name']}")
        print(f"   Status: {run['status']} - {run['conclusion'] or 'Running'}")
        print(f"   Branch: {run['head_branch']}")
        print(f"   Triggered by: {run['event']}")
        print(f"   Started: {run['run_started_at']}")
        print(f"   URL: {run['html_url']}")
        print()
    
    return runs


def main():
    parser = argparse.ArgumentParser(description="NEXUS GitHub API CLI")
    parser.add_argument("--token", help="GitHub Personal Access Token")
    parser.add_argument("--action", required=True, choices=[
        "list_repos", "repo_info", "list_issues", "create_issue",
        "list_branches", "workflow_runs"
    ], help="Action to perform")
    parser.add_argument("--title", help="Issue title (for create_issue)")
    parser.add_argument("--body", default="", help="Issue body (for create_issue)")
    
    args = parser.parse_args()
    
    # Get token
    token = args.token or get_token()
    
    try:
        # Execute action
        if args.action == "list_repos":
            list_repos(token)
        elif args.action == "repo_info":
            get_repo_info(token)
        elif args.action == "list_issues":
            list_issues(token)
        elif args.action == "create_issue":
            if not args.title:
                print("❌ Error: --title required for create_issue")
                sys.exit(1)
            create_issue(token, args.title, args.body)
        elif args.action == "list_branches":
            list_branches(token)
        elif args.action == "workflow_runs":
            get_workflow_runs(token)
        else:
            print(f"❌ Unknown action: {args.action}")
            sys.exit(1)
    
    except httpx.HTTPError as e:
        print(f"\n❌ API Error: {e}")
        if hasattr(e, 'response') and e.response:
            print(f"   Status: {e.response.status_code}")
            print(f"   Response: {e.response.text}")
        sys.exit(1)
    except Exception as e:
        print(f"\n❌ Error: {e}")
        sys.exit(1)


if __name__ == "__main__":
    main()