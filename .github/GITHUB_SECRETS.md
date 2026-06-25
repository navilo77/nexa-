# GitHub Secrets Setup Guide

## 🔐 required Secrets for NEXUS

### **1. Create Secrets in GitHub:**

Go to: https://github.com/navilo77/nexa-/settings/secrets/actions

Click "New repository secret" for each:

---

### **Optional: Vercel Deployment**

If you want to deploy to Vercel:

| Secret Name | Value | How to Get |
|-------------|-------|------------|
| `VERCEL_TOKEN` | Your Vercel token | https://vercel.com/account/tokens |
| `VERCEL_ORG_ID` | Your organization ID | Vercel dashboard → Settings |
| `VERCEL_PROJECT_ID` | Project ID | Vercel project URL (e.g., `prj_xxx`) |

---

### **Optional: Supabase (for Backend)**

If your backend needs Supabase credentials in CI:

| Secret Name | Value | How to Get |
|-------------|-------|------------|
| `SUPABASE_URL` | `https://xxx.supabase.co` | Supabase Dashboard → Settings → API |
| `SUPABASE_ANON_KEY` | Your anon key | Supabase Dashboard → Settings → API |
| `SUPABASE_SERVICE_KEY` | Your service role key | Supabase Dashboard → Settings → API |

---

### **Optional: Docker Hub**

If you want to push Docker images:

| Secret Name | Value | How to Get |
|-------------|-------|------------|
| `DOCKER_USERNAME` | Your Docker Hub username | dockerhub.com |
| `DOCKER_TOKEN` | Access token | https://hub.docker.com/settings/security |

---

## 🚀 How to Add Secrets:

1. Go to your repo: https://github.com/navilo77/nexa-
2. Click **Settings** tab
3. Click **Secrets and variables** → **Actions**
4. Click **New repository secret**
5. Enter Name and Value
6. Click **Add secret**

---

## 📝 Current Workflow Features:

✅ **Frontend Build:**
- Node.js 20 setup
- pnpm install
- Lint check
- Build (Astro)
- Upload artifacts

✅ **Backend Build:**
- Python 3.11 setup
- uv package manager
- Install dependencies
- Lint check (flake8)
- Structure validation

✅ **Docker Build:**
- Build web image
- Build API image
- Test locally

🔄 **Deploy (Commented Out):**
- Uncomment `deploy` job in `.github/workflows/ci-cd.yml`
- Add Vercel secrets
- Auto-deploy on main branch push

---

## 🎯 Next Steps:

1. **Add secrets** (if needed) in GitHub repo settings
2. **Commit & push** the workflow file
3. **Check Actions tab** to see CI running
4. **Customize** workflow as needed

---

## 🔗 Useful Links:

- GitHub Actions Docs: https://docs.github.com/actions
- Vercel GitHub Integration: https://vercel.com/docs/git#github
- Supabase GitHub Actions: https://supabase.com/docs/guides/getting-started/quickstarts