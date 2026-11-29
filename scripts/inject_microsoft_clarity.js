const fs = require('fs');
const path = require('path');

const CLARITY_SNIPPET = `  <!-- Microsoft Clarity -->
  <link rel="preconnect" href="https://www.clarity.ms">
  <script type="text/javascript">
    (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "zl2t5by8jn");
  </script>`;

function processDirectory(dir) {
  let count = 0;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (['node_modules', '.git', '.github', 'dist', 'build', 'audit_reports'].includes(entry.name)) continue;
      count += processDirectory(fullPath);
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      if (content.includes('zl2t5by8jn')) continue;

      if (content.includes("gtag('config', 'G-NE094X2Q7H');\n  </script>")) {
        content = content.replace(
          "gtag('config', 'G-NE094X2Q7H');\n  </script>",
          "gtag('config', 'G-NE094X2Q7H');\n  </script>\n" + CLARITY_SNIPPET
        );
      } else if (content.includes("gtag('config', 'G-NE094X2Q7H');\r\n  </script>")) {
        content = content.replace(
          "gtag('config', 'G-NE094X2Q7H');\r\n  </script>",
          "gtag('config', 'G-NE094X2Q7H');\r\n  </script>\r\n" + CLARITY_SNIPPET
        );
      } else if (content.includes("</head>")) {
        content = content.replace("</head>", CLARITY_SNIPPET + "\n</head>");
      }

      fs.writeFileSync(fullPath, content, 'utf8');
      count++;
    }
  }
  return count;
}

const updatedCount = processDirectory('.');
console.log(`Successfully injected Microsoft Clarity into ${updatedCount} HTML files.`);
