const fs = require('fs');
let content = fs.readFileSync('src/pages/Auth.tsx', 'utf8');

// replace imports
content = content.replace('signInWithRedirect, getRedirectResult, ', 'signInWithPopup, ');

// remove checkRedirectResult
content = content.replace(/useEffect\(\(\) => \{\s+const checkRedirectResult[\s\S]*?checkRedirectResult\(\);\s+\}, \[navigate\]\);/, '');

// update handleGoogleSignIn
content = content.replace(/await signInWithRedirect\(auth, provider\);/, `const cred = await signInWithPopup(auth, provider);
      if (cred) {
        await setDoc(doc(db, "users", cred.user.uid), {
          name: cred.user.displayName || "User",
          email: cred.user.email,
          role: "Client",
          marketing_opt_in: true,
        }, { merge: true });
        navigate("/dashboard");
      }`);

fs.writeFileSync('src/pages/Auth.tsx', content);
