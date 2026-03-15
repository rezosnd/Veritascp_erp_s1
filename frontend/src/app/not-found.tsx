export default function NotFound() {
  return (
    <div style={{ padding: 40, textAlign: 'center' }}>
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
    </div>
  );
}
schoolapp@ip-172-31-15-30:~$ cd ~/schoolmanagementsystem
// Custom 404 page for Next.js App Router
export default function NotFound() {
  return (
    <div style={{ padding: 40, textAlign: 'center' }}>
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
    </div>
  );
}
schoolapp@ip-172-31-15-30:~/schoolmanagementsystem$ cd frontend
NEXT_TELEMETRY_DISABLED=1 NODE_OPTIONS="--max-old-space-size=1536" npx next build --no-lint
 ⚠ Linting is disabled.
 ⚠ Warning: Next.js inferred your workspace root, but it may not be correct.
 We detected multiple lockfiles and selected the directory of /home/schoolapp/package-lock.json as the root directory.
 To silence this warning, set `outputFileTracingRoot` in your Next.js config, or consider removing one of the lockfiles if it's not needed.
   See https://nextjs.org/docs/app/api-reference/config/next-config-js/output#caveats for more information.
 Detected additional lockfiles:
   * /home/schoolapp/schoolmanagementsystem/package-lock.json

   ▲ Next.js 15.5.7

   Creating an optimized production build ...
 ✓ Compiled successfully in 4.9min
   Skipping validation of types
 ✓ Collecting page data
[TypeError: Cannot read properties of null (reading 'useContext')]
Error occurred prerendering page "/404". Read more: https://nextjs.org/docs/messages/prerender-error
[TypeError: Cannot read properties of null (reading 'useContext')]
Export encountered an error on /404, exiting the build.
 ⨯ Next.js build worker exited with code: 1 and signal: null
