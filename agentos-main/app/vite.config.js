import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { execSync } from 'child_process'

function gitChangelogPlugin() {
  const virtualModuleId = 'virtual:git-changelog'
  const resolvedVirtualModuleId = '\0' + virtualModuleId

  return {
    name: 'vite-plugin-git-changelog',
    resolveId(id) {
      if (id === virtualModuleId) {
        return resolvedVirtualModuleId
      }
    },
    load(id) {
      if (id === resolvedVirtualModuleId) {
        try {
          // Check if repository is shallow and unshallow if needed (for CI like Cloudflare Pages)
          try {
            const isShallow = execSync('git rev-parse --is-shallow-repository', { encoding: 'utf-8' }).trim() === 'true';
            if (isShallow) {
              console.log('Detected shallow repository, fetching full history...');
              execSync('git fetch --unshallow', { stdio: 'inherit' });
            }
          } catch (e) {
            console.warn('Failed to unshallow repository, continuing with existing history:', e.message);
          }

          // get all commits
          // format: Hash, Date, Subject, Body separated by special delimiters
          const result = execSync('git log --pretty=format:"%H---FIELD_DELIM---%cI---FIELD_DELIM---%s---FIELD_DELIM---%b---COMMIT_DELIM---"', { encoding: 'utf-8' })
          
          const commits = result.split('---COMMIT_DELIM---').filter(s => s.trim() !== '').map(commitStr => {
            const parts = commitStr.trim().split('---FIELD_DELIM---')
            return {
              hash: parts[0],
              date: parts[1],
              subject: parts[2],
              body: parts.slice(3).join('---FIELD_DELIM---') 
            }
          })
          
          return `export default ${JSON.stringify(commits)}`
        } catch (error) {
          console.error('Failed to parse git log:', error)
          return `export default []`
        }
      }
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), gitChangelogPlugin()],
})
