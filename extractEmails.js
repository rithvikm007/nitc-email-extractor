function extractDirectoryEmailsLocally() {
  // 1. Paste your raw list from Excel exactly as it is between the backticks (`)
  const rawExcelList = `
B24XXXXCS
B23XXXXCS
B25XXXXME
B24XXXXEC
B25XXXXPE
  `; 
  
  // Clean up the raw input into a proper array
  const attendeeIDs = rawExcelList
    .split('\n')     
    .map(id => id.trim().toLowerCase()) 
    .filter(id => id.length > 0);
    
  const foundEmails = {};
  let pageToken = null;
  
  Logger.log(`Fetching directory and scanning for ${attendeeIDs.length} IDs...`);

  do {
    // Fetch the directory in batches of 1000
    const response = People.People.listDirectoryPeople({
      readMask: "emailAddresses",
      sources: ["DIRECTORY_SOURCE_TYPE_DOMAIN_PROFILE", "DIRECTORY_SOURCE_TYPE_DOMAIN_CONTACT"],
      pageSize: 1000,
      pageToken: pageToken
    });
    
    // Scan the batch for our IDs
    if (response.people) {
      response.people.forEach(person => {
        if (person.emailAddresses && person.emailAddresses.length > 0) {
          const email = person.emailAddresses[0].value.toLowerCase();
          
          attendeeIDs.forEach(id => {
            if (email.includes(id)) {
              foundEmails[id] = email;
            }
          });
        }
      });
    }
    pageToken = response.nextPageToken;
    
  } while (pageToken); 
  
  // Create a clean array of just the emails
  const finalEmailList = [];
  attendeeIDs.forEach(id => {
    if (foundEmails[id]) {
      finalEmailList.push(foundEmails[id]);
    } else {
      Logger.log(`Warning: Could not find email for ID ${id}`);
    }
  });

  // Print them as a single comma-separated string
  Logger.log("\n--- Copy and paste this directly into cc/bcc ---\n");
  Logger.log(finalEmailList.join(', '));
}
