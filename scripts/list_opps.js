const opps = require('../data/backlink_opportunities.json').opportunities;
console.log('Total opportunities in Book v2:', opps.length);
opps.forEach(o => {
  console.log(`${o.opportunity_id} | ${o.name} (${o.domain}) | DA ${o.domain_authority} | ${o.category} | Type: ${o.opportunity_type} | URL: ${o.submission_url || o.target_url}`);
});
