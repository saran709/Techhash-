const fs = require('fs');
let content = fs.readFileSync('src/pages/Contact.tsx', 'utf8');

// Replace contact@trusthash.com
content = content.replace('contact@trusthash.com', 'trusthashsolution@gmail.com');
// Replace Salem, Tamil Nadu, India (add phone if missing or replace)
content = content.replace(
  '<span className="text-[#e5e5e5]">TrustHash Solutions<br />Salem, Tamil Nadu<br />India</span>',
  '<span className="text-[#e5e5e5]">TrustHash Solutions<br />Salem, Tamil Nadu<br />India<br /><br />Phone: +91 93613 50585<br />Insta: @trusthash_solution</span>'
);

// update select options
content = content.replace(
  '<option value="General Inquiry">General Inquiry</option>',
  `<option value="General Inquiry">General Inquiry</option>
                    <option value="dapp-launcher-starter">DApp Launcher Starter</option>
                    <option value="dapp-launcher-pro">DApp Launcher Pro</option>
                    <option value="dapp-development">DApp Development Service</option>
                    <option value="dapp-launcher-enterprise">DApp Launcher Enterprise</option>
                    <option value="dao-governance">DAO Governance Portal</option>
                    <option value="blockchain-consultancy">Blockchain Consulting</option>`
);

// clear out old options by replacing them individually, or just write file
fs.writeFileSync('src/pages/Contact.tsx', content);
