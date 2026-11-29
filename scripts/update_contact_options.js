const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../contact.html');
let content = fs.readFileSync(filePath, 'utf8');

const targetRegex = /<select id="inquiryTopic" name="topic" class="form-select" required>[\s\S]*?<\/select>/;

const newSelect = `<select id="inquiryTopic" name="topic" class="form-select" required>
              <option value="">Select a topic...</option>
              <option value="subscription">AI Software Subscription &amp; Instant Delivery</option>
              <option value="turnitin">Turnitin Similarity &amp; AI Detection (Non-Repository)</option>
              <option value="dev_services">Custom Web Development &amp; Vibe Coding Rescue</option>
              <option value="automation">WhatsApp Bot &amp; AI Voice Agent Automation</option>
              <option value="infra">Cloudflare Security, Coolify &amp; SaaS Cost Optimization</option>
              <option value="package">Turnkey Bundled Packages (Launch / Grow / Automate)</option>
              <option value="warranty">30-Day Replacement Warranty Claim</option>
              <option value="payment">SadaPay / NayaPay / EasyPaisa / Raast Payment Verification</option>
              <option value="corporate">Corporate &amp; Agency Bulk Seats</option>
              <option value="general">General Technical Inquiry</option>
            </select>`;

if (targetRegex.test(content)) {
  content = content.replace(targetRegex, newSelect);
  fs.writeFileSync(filePath, content, 'utf8');
  console.log('contact.html updated successfully with expanded topics!');
} else {
  console.error('Target select not found');
}
